import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/admin/ui'
import { ProdutoForm } from '@/components/admin/produto-form'
import { bibliotecaDeMidia } from '@/lib/admin/dados'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import type { Product, ProductStage } from '@/lib/types'
import { comoListaDeTexto } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function EditarProdutoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await exigirAdmin()
  const { slug } = await params
  const db = requireDb()

  const [row, biblioteca] = await Promise.all([
    db.product.findUnique({ where: { slug } }),
    bibliotecaDeMidia(),
  ])
  if (!row) notFound()

  const produto: Product = {
    slug: row.slug,
    nome: row.nome,
    tagline: row.tagline,
    descricao: row.descricao,
    problema: row.problema,
    publico: row.publico,
    estagio: row.estagio as ProductStage,
    url: row.url ?? undefined,
    capa: row.capa ?? undefined,
    capaAlt: row.capaAlt ?? undefined,
    tecnologias: comoListaDeTexto(row.tecnologias),
    ordem: row.ordem,
    publicado: row.publicado,
  }

  return (
    <>
      <PageHeader titulo={produto.nome} texto="As alterações vão para /labs assim que você salvar." />
      <ProdutoForm produto={produto} biblioteca={biblioteca} />
    </>
  )
}
