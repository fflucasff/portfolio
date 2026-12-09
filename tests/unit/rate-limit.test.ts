import { describe, expect, it } from 'vitest'
import { clientIp, rateLimit, resetRateLimit } from '@/lib/rate-limit'

describe('rateLimit', () => {
  it('permite ate o limite e bloqueia depois', () => {
    const chave = `teste-${Math.random()}`
    for (let i = 0; i < 3; i += 1) {
      expect(rateLimit(chave, 3, 60_000).permitido).toBe(true)
    }
    const bloqueado = rateLimit(chave, 3, 60_000)
    expect(bloqueado.permitido).toBe(false)
    expect(bloqueado.esperarSegundos).toBeGreaterThan(0)
  })

  it('conta cada chave separadamente', () => {
    const a = `a-${Math.random()}`
    const b = `b-${Math.random()}`
    rateLimit(a, 1, 60_000)
    expect(rateLimit(a, 1, 60_000).permitido).toBe(false)
    expect(rateLimit(b, 1, 60_000).permitido).toBe(true)
  })

  it('libera a chave apos reset', () => {
    const chave = `reset-${Math.random()}`
    rateLimit(chave, 1, 60_000)
    expect(rateLimit(chave, 1, 60_000).permitido).toBe(false)
    resetRateLimit(chave)
    expect(rateLimit(chave, 1, 60_000).permitido).toBe(true)
  })

  it('expira a janela', async () => {
    const chave = `janela-${Math.random()}`
    rateLimit(chave, 1, 20)
    expect(rateLimit(chave, 1, 20).permitido).toBe(false)
    await new Promise((r) => setTimeout(r, 40))
    expect(rateLimit(chave, 1, 20).permitido).toBe(true)
  })
})

describe('clientIp', () => {
  it('usa o primeiro endereco de x-forwarded-for', () => {
    const h = new Headers({ 'x-forwarded-for': '203.0.113.5, 10.0.0.1' })
    expect(clientIp(h)).toBe('203.0.113.5')
  })

  it('cai para x-real-ip', () => {
    expect(clientIp(new Headers({ 'x-real-ip': '198.51.100.7' }))).toBe('198.51.100.7')
  })

  it('devolve um valor conhecido quando nao ha cabecalho', () => {
    expect(clientIp(new Headers())).toBe('desconhecido')
  })
})
