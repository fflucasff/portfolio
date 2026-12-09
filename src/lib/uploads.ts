import 'server-only'
import { createHash, randomUUID } from 'node:crypto'
import { mkdir, realpath, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { env } from './env'

/**
 * Biblioteca de midia.
 *
 * O diretorio e definido por UPLOADS_DIR e precisa ficar FORA da pasta de
 * build, para sobreviver a cada redeploy. Sem a variavel, o padrao e
 * `public/uploads` dentro do projeto, o que funciona em desenvolvimento mas
 * NAO sobrevive a um deploy que substitui a pasta inteira. DEPLOY_HOSTINGER.md
 * explica como apontar para um caminho persistente.
 */
export const UPLOADS_PUBLIC_PREFIX = '/uploads'

export function uploadsDir(): string {
  return env.uploadsDir ?? path.join(process.cwd(), 'public', 'uploads')
}

function dentroDe(base: string, alvo: string): boolean {
  const relativo = path.relative(base, alvo)
  return relativo !== '' && relativo !== '..' &&
    !relativo.startsWith(`..${path.sep}`) && !path.isAbsolute(relativo)
}

export async function resolverArquivoUpload(segmentos: string[]): Promise<string | null> {
  if (segmentos.length === 0 || segmentos.some((s) => !s || s === '.' || s === '..' || /[/\\:\x00]/.test(s))) {
    return null
  }
  const base = await realpath(uploadsDir())
  const alvo = path.join(base, ...segmentos)
  return dentroDe(base, await realpath(alvo)) ? alvo : null
}

/** Tipos aceitos, conferidos pela assinatura do arquivo, nao pela extensao. */
const ASSINATURAS: { mime: string; ext: string; teste: (b: Buffer) => boolean }[] = [
  {
    mime: 'image/jpeg',
    ext: 'jpg',
    teste: (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  },
  {
    mime: 'image/png',
    ext: 'png',
    teste: (b) =>
      b.length > 8 &&
      b[0] === 0x89 &&
      b[1] === 0x50 &&
      b[2] === 0x4e &&
      b[3] === 0x47 &&
      b[4] === 0x0d &&
      b[5] === 0x0a &&
      b[6] === 0x1a &&
      b[7] === 0x0a,
  },
  {
    mime: 'image/webp',
    ext: 'webp',
    teste: (b) =>
      b.length > 12 && b.subarray(0, 4).toString('ascii') === 'RIFF' && b.subarray(8, 12).toString('ascii') === 'WEBP',
  },
  {
    mime: 'image/avif',
    ext: 'avif',
    teste: (b) => b.length > 12 && b.subarray(4, 8).toString('ascii') === 'ftyp' && b.subarray(8, 12).toString('ascii').startsWith('avif'),
  },
  {
    mime: 'image/gif',
    ext: 'gif',
    teste: (b) => b.length > 6 && b.subarray(0, 6).toString('ascii').startsWith('GIF8'),
  },
]

export const TAMANHO_MAXIMO = 8 * 1024 * 1024

export type ArquivoAceito = {
  url: string
  caminhoAbsoluto: string
  nomeArquivo: string
  mime: string
  tamanho: number
  largura?: number
  altura?: number
}

export class ErroDeUpload extends Error {}

/** Le as dimensoes de PNG, JPEG, GIF e WebP simples, sem dependencia externa. */
export function dimensoes(buffer: Buffer): { largura: number; altura: number } | null {
  try {
    if (buffer.subarray(1, 4).toString('ascii') === 'PNG') {
      return { largura: buffer.readUInt32BE(16), altura: buffer.readUInt32BE(20) }
    }
    if (buffer.subarray(0, 6).toString('ascii').startsWith('GIF8')) {
      return { largura: buffer.readUInt16LE(6), altura: buffer.readUInt16LE(8) }
    }
    if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') {
      const formato = buffer.subarray(12, 16).toString('ascii')
      if (formato === 'VP8X') {
        return {
          largura: 1 + buffer.readUIntLE(24, 3),
          altura: 1 + buffer.readUIntLE(27, 3),
        }
      }
      if (formato === 'VP8 ') {
        return { largura: buffer.readUInt16LE(26) & 0x3fff, altura: buffer.readUInt16LE(28) & 0x3fff }
      }
      if (formato === 'VP8L') {
        const bits = buffer.readUInt32LE(21)
        return { largura: (bits & 0x3fff) + 1, altura: ((bits >> 14) & 0x3fff) + 1 }
      }
      return null
    }
    if (buffer[0] === 0xff && buffer[1] === 0xd8) {
      let i = 2
      while (i < buffer.length - 9) {
        if (buffer[i] !== 0xff) {
          i += 1
          continue
        }
        const marcador = buffer[i + 1] ?? 0
        if (marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador)) {
          return { largura: buffer.readUInt16BE(i + 7), altura: buffer.readUInt16BE(i + 5) }
        }
        i += 2 + buffer.readUInt16BE(i + 2)
      }
    }
  } catch {
    return null
  }
  return null
}

function nomeSeguro(original: string, ext: string): string {
  const base = path
    .basename(original, path.extname(original))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  const sufixo = randomUUID().slice(0, 8)
  return `${base || 'arquivo'}-${sufixo}.${ext}`
}

/**
 * Grava um arquivo enviado pelo painel.
 *
 * Valida tamanho, assinatura e dimensoes. Nunca confia no nome nem no
 * Content-Type informados pelo navegador, e nunca grava fora do diretorio
 * configurado.
 */
export async function salvarUpload(arquivo: File, pasta?: string): Promise<ArquivoAceito> {
  if (arquivo.size <= 0) throw new ErroDeUpload('Arquivo vazio.')
  if (arquivo.size > TAMANHO_MAXIMO) {
    throw new ErroDeUpload(`Arquivo acima do limite de ${Math.round(TAMANHO_MAXIMO / 1024 / 1024)} MB.`)
  }

  const buffer = Buffer.from(await arquivo.arrayBuffer())
  const assinatura = ASSINATURAS.find((a) => a.teste(buffer))
  if (!assinatura) {
    throw new ErroDeUpload('Formato nao aceito. Envie JPG, PNG, WebP, AVIF ou GIF.')
  }

  const medidas = dimensoes(buffer)
  if (medidas && (medidas.largura > 8000 || medidas.altura > 8000)) {
    throw new ErroDeUpload('Imagem maior que 8000px. Reduza antes de enviar.')
  }

  // A pasta e normalizada e nunca sai do diretorio base.
  const subpasta = (pasta ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 40)

  const configurado = uploadsDir()
  const raizApp = await realpath(process.cwd())
  if (env.isProduction && (!env.uploadsDir || !path.isAbsolute(configurado))) {
    throw new ErroDeUpload('Configure UPLOADS_DIR com um caminho absoluto e persistente.')
  }
  await mkdir(configurado, { recursive: true, mode: 0o700 })
  const base = await realpath(configurado)
  if (env.isProduction && (base === raizApp || dentroDe(raizApp, base))) {
    throw new ErroDeUpload('UPLOADS_DIR deve ficar fora da aplicação.')
  }

  const destino = subpasta ? path.join(base, subpasta) : base
  await mkdir(destino, { recursive: true, mode: 0o700 })
  const resolvido = await realpath(destino)
  if (subpasta && !dentroDe(base, resolvido)) throw new ErroDeUpload('Pasta inválida.')

  const nomeArquivo = nomeSeguro(arquivo.name || 'arquivo', assinatura.ext)
  const caminhoAbsoluto = path.join(resolvido, nomeArquivo)
  await writeFile(caminhoAbsoluto, buffer, { flag: 'wx', mode: 0o600 })

  const url = subpasta
    ? `${UPLOADS_PUBLIC_PREFIX}/${subpasta}/${nomeArquivo}`
    : `${UPLOADS_PUBLIC_PREFIX}/${nomeArquivo}`

  return {
    url,
    caminhoAbsoluto,
    nomeArquivo,
    mime: assinatura.mime,
    tamanho: buffer.length,
    largura: medidas?.largura,
    altura: medidas?.altura,
  }
}

/** Remove o arquivo do disco. Ignora ausencia, para a exclusao ser idempotente. */
export async function removerUpload(url: string): Promise<void> {
  if (!url.startsWith(`${UPLOADS_PUBLIC_PREFIX}/`)) return
  const relativo = url.slice(UPLOADS_PUBLIC_PREFIX.length + 1)
  const alvo = await resolverArquivoUpload(relativo.split('/')).catch(() => null)
  if (alvo) await unlink(alvo).catch(() => undefined)
}

/** Identidade do conteudo, usada para evitar duplicata na biblioteca. */
export function impressao(buffer: Buffer): string {
  return createHash('sha256').update(buffer).digest('hex').slice(0, 32)
}
