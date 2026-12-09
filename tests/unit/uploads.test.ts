import { describe, expect, it } from 'vitest'
import { dimensoes } from '@/lib/uploads'

/** PNG minimo de 3 x 2, montado a mao para testar a leitura do cabecalho. */
function pngFalso(largura: number, altura: number): Buffer {
  const b = Buffer.alloc(24)
  b.write('\x89PNG\r\n\x1a\n', 0, 'binary')
  b.write('IHDR', 12, 'ascii')
  b.writeUInt32BE(largura, 16)
  b.writeUInt32BE(altura, 20)
  return b
}

function gifFalso(largura: number, altura: number): Buffer {
  const b = Buffer.alloc(10)
  b.write('GIF89a', 0, 'ascii')
  b.writeUInt16LE(largura, 6)
  b.writeUInt16LE(altura, 8)
  return b
}

describe('dimensoes', () => {
  it('le PNG', () => {
    expect(dimensoes(pngFalso(1200, 750))).toEqual({ largura: 1200, altura: 750 })
  })

  it('le GIF', () => {
    expect(dimensoes(gifFalso(64, 48))).toEqual({ largura: 64, altura: 48 })
  })

  it('devolve null para conteudo desconhecido', () => {
    expect(dimensoes(Buffer.from('nao e imagem nenhuma'))).toBeNull()
  })

  it('nao lanca com buffer truncado', () => {
    expect(() => dimensoes(Buffer.from([0xff, 0xd8]))).not.toThrow()
  })
})
