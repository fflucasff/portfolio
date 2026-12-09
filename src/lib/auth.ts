import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { env } from './env'
import { prisma, requireDb } from './db'
import { hashPassword, verifyPassword } from './password'

export { hashPassword, verifyPassword }

export const SESSION_COOKIE = 'lff_admin_session'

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
 * de terceiros. Esta checagem é a segunda camada, para requisicoes vindas de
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
