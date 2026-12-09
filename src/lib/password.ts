import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

/**
 * Hash de senha.
 *
 * Fica separado de `auth.ts` porque tambem roda fora do Next, no script que
 * cria o administrador. `auth.ts` e marcado como `server-only` e so carrega
 * dentro da aplicacao.
 */
const scrypt = promisify(scryptCb) as (
  senha: string | Buffer,
  sal: string | Buffer,
  tamanho: number,
  opcoes?: { N?: number; r?: number; p?: number; maxmem?: number },
) => Promise<Buffer>

// N=2^15 fica em torno de 100ms num servidor compartilhado: caro o bastante
// para forca bruta, barato o bastante para um login humano.
const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64, maxmem: 96 * 1024 * 1024 }

/** Formato: `scrypt$N$r$p$salBase64$hashBase64`. */
export async function hashPassword(senha: string): Promise<string> {
  const sal = randomBytes(16)
  const derivado = await scrypt(senha.normalize('NFKC'), sal, SCRYPT.keylen, {
    N: SCRYPT.N,
    r: SCRYPT.r,
    p: SCRYPT.p,
    maxmem: SCRYPT.maxmem,
  })
  return ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, sal.toString('base64'), derivado.toString('base64')].join('$')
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
    if (esperado.length === 0 || sal.length === 0) return false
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
