import 'server-only'

/**
 * Limitador de taxa em memoria.
 *
 * Limitacao conhecida e documentada: o estado vive no processo. Na Hostinger a
 * aplicacao roda como um processo Node unico, entao o limite vale para todo o
 * site. Se um dia houver mais de uma instancia, este modulo precisa migrar
 * para uma tabela ou para um armazenamento compartilhado.
 */
type Registro = { contagem: number; expiraEm: number }

const baldes = new Map<string, Registro>()
let ultimaLimpeza = Date.now()

function limpar(agora: number) {
  if (agora - ultimaLimpeza < 60_000) return
  ultimaLimpeza = agora
  for (const [chave, registro] of baldes) {
    if (registro.expiraEm <= agora) baldes.delete(chave)
  }
}

export type ResultadoLimite = {
  permitido: boolean
  restante: number
  esperarSegundos: number
}

export function rateLimit(chave: string, limite: number, janelaMs: number): ResultadoLimite {
  const agora = Date.now()
  limpar(agora)

  const atual = baldes.get(chave)
  if (!atual || atual.expiraEm <= agora) {
    baldes.set(chave, { contagem: 1, expiraEm: agora + janelaMs })
    return { permitido: true, restante: limite - 1, esperarSegundos: 0 }
  }

  atual.contagem += 1
  if (atual.contagem > limite) {
    return {
      permitido: false,
      restante: 0,
      esperarSegundos: Math.ceil((atual.expiraEm - agora) / 1000),
    }
  }
  return { permitido: true, restante: limite - atual.contagem, esperarSegundos: 0 }
}

/** Zera o balde de uma chave. Usado apos login bem-sucedido. */
export function resetRateLimit(chave: string): void {
  baldes.delete(chave)
}

/** IP do cliente atras do proxy da hospedagem. */
export function clientIp(h: Headers): string {
  const forwarded = h.get('x-forwarded-for')
  if (forwarded) {
    const primeiro = forwarded.split(',')[0]?.trim()
    if (primeiro) return primeiro
  }
  return h.get('x-real-ip') ?? 'desconhecido'
}
