import { PageHeader } from '@/components/admin/ui'
import { MidiaPainel, type Asset } from '@/components/admin/midia-painel'
import { Alert } from '@/components/ui/alert'
import { requireDb } from '@/lib/db'
import { env } from '@/lib/env'
import { exigirAdmin } from '@/lib/admin/sessao'

export const dynamic = 'force-dynamic'

export default async function MidiaPage() {
  await exigirAdmin()
  const db = requireDb()

  const assets = await db.mediaAsset.findMany({ orderBy: { criadoEm: 'desc' }, take: 200 })
  const urls = assets.map((a) => a.url)

  // Uma consulta por tabela, para marcar o que nao pode ser excluido.
  const [capas, ogs, produtos, galerias] = await Promise.all([
    db.project.findMany({ where: { capa: { in: urls } }, select: { capa: true } }),
    db.project.findMany({ where: { ogImage: { in: urls } }, select: { ogImage: true } }),
    db.product.findMany({ where: { capa: { in: urls } }, select: { capa: true } }),
    db.projectMedia.findMany({ where: { url: { in: urls } }, select: { url: true } }),
  ])

  const emUso = new Set<string>([
    ...capas.map((p) => p.capa),
    ...ogs.map((p) => p.ogImage).filter((u): u is string => Boolean(u)),
    ...produtos.map((p) => p.capa).filter((u): u is string => Boolean(u)),
    ...galerias.map((m) => m.url),
  ])

  const lista: Asset[] = assets.map((a) => ({
    id: a.id,
    url: a.url,
    nomeArquivo: a.nomeArquivo,
    mime: a.mime,
    tamanho: a.tamanho,
    largura: a.largura,
    altura: a.altura,
    alt: a.alt,
    legenda: a.legenda,
    pasta: a.pasta,
    emUso: emUso.has(a.url),
  }))

  return (
    <>
      <PageHeader
        titulo="Mídia"
        texto="Imagens usadas em projetos, produtos e galerias. O arquivo fica no disco do servidor."
      />

      {!env.uploadsDir ? (
        <Alert tone="warning" className="mb-8" titulo="Armazenamento persistente não configurado">
          {env.isProduction
            ? 'Para habilitar novos uploads, configure UPLOADS_DIR com um caminho absoluto fora da aplicação.'
            : 'Neste ambiente, os uploads são gravados em public/uploads.'}
        </Alert>
      ) : null}

      <MidiaPainel assets={lista} />
    </>
  )
}
