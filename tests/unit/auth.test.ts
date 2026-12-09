import { describe, expect, it } from 'vitest'
import { hashPassword, verifyPassword } from '@/lib/password'

describe('hash de senha', () => {
  it('confere a senha correta', async () => {
    const hash = await hashPassword('senha-de-teste-123')
    expect(await verifyPassword('senha-de-teste-123', hash)).toBe(true)
  })

  it('recusa senha errada', async () => {
    const hash = await hashPassword('senha-de-teste-123')
    expect(await verifyPassword('senha-de-teste-124', hash)).toBe(false)
  })

  it('gera hash diferente para a mesma senha, pelo sal aleatorio', async () => {
    const a = await hashPassword('mesma-senha')
    const b = await hashPassword('mesma-senha')
    expect(a).not.toBe(b)
    expect(await verifyPassword('mesma-senha', a)).toBe(true)
    expect(await verifyPassword('mesma-senha', b)).toBe(true)
  })

  it('nao guarda a senha em texto', async () => {
    const hash = await hashPassword('texto-secreto')
    expect(hash).not.toContain('texto-secreto')
    expect(hash.startsWith('scrypt$')).toBe(true)
  })

  it('retorna false em vez de lancar quando o hash e invalido', async () => {
    expect(await verifyPassword('x', '')).toBe(false)
    expect(await verifyPassword('x', 'formato-errado')).toBe(false)
    expect(await verifyPassword('x', 'scrypt$a$b$c$d$e')).toBe(false)
  })

  it('normaliza unicode antes de comparar', async () => {
    const composta = 'senha\u00e7\u00e3o'
    const decomposta = 'senhac\u0327a\u0303o'
    const hash = await hashPassword(composta)
    expect(await verifyPassword(decomposta, hash)).toBe(true)
  })
})
