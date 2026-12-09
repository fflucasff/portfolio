import 'server-only'
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { cookies, headers } from 'next/headers'
import { env } from './env'
import { prisma, requireDb } from './db'

const scrypt = promisify(scryptCb) as (
  senha: string | Buffer,
  sal: string | Buffer,
  tamanho: number,
  opcoes?: { N?: number; r?: number; p?: number; maxmem?: number },
) => Promise<Buffer>

export const SESSION_COOKIE = 'lff_admin_session'

// Parametros de custo do scrypt. N=2^15 fica em torno de 100ms num servidor
// compartilhado, que e o alvo: caro o bastante para forca bruta, barato o
// bastante para um login humano.
const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64, maxmem: 96 * 1024 * 1024 }

// ------------------------------------------------------------------ senha

/** Gera o hash de uma senha. Formato: `scrypt$N$r$p$salBase64$hashBase64`. */
export async function hashPassword(senha: string): Promise<string> {
  const sal = randomBytes(16)
  const derivado = await scrypt(senha.normalize('NFKC'), sal, SCRYPT.keylen, {
    N: SCRYPT.N,
    r: SCRYPT.r,
    p: SCRYPT.p,
    maxmem: SCRYPT.maxmem,
  })
  return [
    'scrypt',
    SCRYPT.N,
    SCRYPT.r,
    SCRYPT.p,
    sal.toString('base64'),
    derivado.toString('base64'),
  ].join('$')
}

/** Confere a senha em tempo constante. Nunca lanca: retorna false em erro. */
export async function verifyPassword(senha: string, armazenado: string): Promise<boolean> {
  try {
    const partes = armazenado.split('$')
    if (partes.length !== 6 || partes[0] !== 'scrypt') return false
    const N = Number(partes[1])
    const r = Number(partes[2])
    const p = Number(partes[3])
    const sal = Buffer.from(partes[4] ?? '', 'base64')
    const esperado = Buffer.from(partes[5] ?? '', 'base64')
    if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p)) return false
    const derivado = await scrypt(senha.normalize('NFKC'), sal, esperado.length, {
      N,
      r,
      p,
      maxmem: SCRYPT.maxmem,
    })
    if (derivado.length !== esperado.length) return false
    return timingSafeEqual(derivado, esperado)
  } catch {
    return false
  }
}

// ---------------------------------------------------------------- sessao

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

export type SessionUser = { id: string; nome: string; email: string }

/** Cria a sessao no banco e devolve o token bruto, que vai para o cookie. */
export async function createSession(
  userId: string,
  meta: { ip?: string; userAgent?: string } = {},
): Promise<{ token: string; expiraEm: Date }> {
  const db = requireDb()
  const token = randomBytes(32).toString('base64url')
  const minutos = Number.isFinite(env.sessionMinutes) ? env.sessionMinutes : 480
  const expiraEm = new Date(Date.now() + minutos * 60_000)
  await db.adminSession.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiraEm,
      ip: meta.ip?.slice(0, 64),
      userAgent: meta.userAgent?.slice(0, 255),
    },
  })
  return { token, expiraEm }
}

export async function destroySession(token: string): Promise<void> {
  if (!prisma) return
  await prisma.adminSession.deleteMany({ where: { tokenHash: hashToken(token) } })
}

/**
 * Usuario da requisicao atual, ou `null`.
 *
 * Toda rota administrativa chama isto no servidor. Nenhuma decisao de
 * autorizacao depende do cliente ou do middleware.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  if (!prisma) return null
  const jar = await cookies()
  const token = jar.get(SESSION_COOKIE)?.value
  if (!token) return null

  const sessao = await prisma.adminSession.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  })
  if (!sessao) return null
  if (sessao.expiraEm.getTime() < Date.now()) {
    await prisma.adminSession.delete({ where: { id: sessao.id } }).catch(() => undefined)
    return null
  }
  if (!sessao.user.ativo) return null

  return { id: sessao.user.id, nome: sessao.user.nome, email: sessao.user.email }
}

/** Igual a `getSessionUser`, mas lanca quando nao ha sessao valida. */
export async function requireSessionUser(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) throw new Error('NAO_AUTORIZADO')
  return user
}

export function sessionCookieOptions(expiraEm: Date) {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'strict' as const,
    path: '/',
    expires: expiraEm,
  }
}

// ------------------------------------------------------------------ CSRF

/**
 * Protecao contra CSRF por verificacao de origem.
 *
 * O cookie de sessao e `SameSite=Strict`, o que ja barra o envio em navegacao
 * de terceiros. Esta checagem e a segunda camada, para requisicoes vindas de
 * clientes que ignorem SameSite.
 */
export async function assertSameOrigin(): Promise<void> {
  const h = await headers()
  const origin = h.get('origin')
  const host = h.get('host')
  if (!origin) return // navegacao direta, sem corpo cross-site
  try {
    const url = new URL(origin)
    if (host && url.host === host) return
    const site = new URL(env.siteUrl)
    if (url.host === site.host) return
  } catch {
    // origem malformada cai no erro abaixo
  }
  throw new Error('ORIGEM_INVALIDA')
}

// --------------------------------------------------------------- auditoria

export async function registrarAuditoria(params: {
  userId?: string | null
  acao: string
  entidade: string
  entidadeId?: string | null
  detalhe?: string | null
  ip?: string | null
}): Promise<void> {
  if (!prisma) return
  await prisma.auditLog
    .create({
      data: {
        userId: params.userId ?? null,
        acao: params.acao.slice(0, 64),
        entidade: params.entidade.slice(0, 64),
        entidadeId: params.entidadeId?.slice(0, 64) ?? null,
        detalhe: params.detalhe ?? null,
        ip: params.ip?.slice(0, 64) ?? null,
      },
    })
    .catch(() => undefined)
}

/** Remove sessoes vencidas. Chamado no login, para a tabela nao crescer. */
export async function limparSessoesVencidas(): Promise<void> {
  if (!prisma) return
  await prisma.adminSession
    .deleteMany({ where: { expiraEm: { lt: new Date() } } })
    .catch(() => undefined)
}
