import { describe, expect, it } from 'vitest'
import { comoListaDeTexto, formatarData, slugify } from '@/lib/utils'

describe('slugify', () => {
  it('remove acentos e normaliza', () => {
    expect(slugify('Clínica Têrsa & Associados')).toBe('clinica-tersa-associados')
  })

  it('nao deixa hifen nas pontas', () => {
    expect(slugify('  --Projeto--  ')).toBe('projeto')
  })
})

describe('comoListaDeTexto', () => {
  it('aceita array', () => {
    expect(comoListaDeTexto(['React', 'Vite'])).toEqual(['React', 'Vite'])
  })

  it('aceita JSON em texto', () => {
    expect(comoListaDeTexto('["React","Vite"]')).toEqual(['React', 'Vite'])
  })

  it('aceita lista separada por virgula', () => {
    expect(comoListaDeTexto('React, Vite')).toEqual(['React', 'Vite'])
  })

  it('devolve lista vazia para nulo e vazio', () => {
    expect(comoListaDeTexto(null)).toEqual([])
    expect(comoListaDeTexto('')).toEqual([])
    expect(comoListaDeTexto(undefined)).toEqual([])
  })

  it('descarta itens que nao sao texto', () => {
    expect(comoListaDeTexto(['React', 3, null])).toEqual(['React'])
  })
})

describe('formatarData', () => {
  it('formata no padrao brasileiro', () => {
    expect(formatarData('2026-03-05T12:00:00.000Z')).toBe('05/03/2026')
  })

  it('devolve tracinho para valor ausente ou invalido', () => {
    expect(formatarData(null)).toBe('-')
    expect(formatarData('nao-e-data')).toBe('-')
  })
})
