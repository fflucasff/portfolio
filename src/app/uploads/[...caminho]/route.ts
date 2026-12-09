import { open } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import { NextResponse } from 'next/server'
import { resolverArquivoUpload } from '@/lib/uploads'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const TIPOS: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
}

/**
 * Serve a midia enviada pelo painel.
 *
 * O diretorio de uploads fica fora da pasta de build, para sobreviver ao
 * redeploy, entao o Next nao o serve como estatico. Esta rota entrega o
 * arquivo com Content-Type derivado da extensao conhecida, e recusa qualquer
 * caminho que escape do diretorio base ou extensao fora da lista.
 */
export async function GET(_req: Request, ctx: { params: Promise<{ caminho: string[] }> }) {
  const { caminho } = await ctx.params
  const extensao = path.extname(caminho.at(-1) ?? '').toLowerCase()
  const tipo = TIPOS[extensao]
  if (!tipo) {
    return new NextResponse('Nao encontrado', { status: 404 })
  }

  const alvo = await resolverArquivoUpload(caminho).catch(() => null)
  const arquivo = alvo ? await open(alvo, 'r').catch(() => null) : null
  if (!arquivo) return new NextResponse('Nao encontrado', { status: 404 })

  try {
    const info = await arquivo.stat()
    if (!info.isFile()) {
      await arquivo.close()
      return new NextResponse('Nao encontrado', { status: 404 })
    }

    const stream = Readable.toWeb(arquivo.createReadStream()) as ReadableStream
    return new NextResponse(stream, {
      headers: {
        'Content-Type': tipo,
        'Content-Length': String(info.size),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    await arquivo.close().catch(() => undefined)
    return new NextResponse('Nao encontrado', { status: 404 })
  }
}
