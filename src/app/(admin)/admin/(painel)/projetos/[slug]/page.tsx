import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/admin/ui'
import { ProjetoForm } from '@/components/admin/projeto-form'
import { Badge } from '@/components/ui/badge'
import { bibliotecaDeMidia, projetoParaEdicao } from '@/lib/admin/dados'
import { exigirAdmin } from '@/lib/admin/sessao'
import { PROJECT_STATUS } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function EditarProjetoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await exigirAdmin()
  const { slug } = await params
  const [projeto, biblioteca] = await Promise.all([projetoParaEdicao(slug), bibliotecaDeMidia()])
  if (!projeto) notFound()

  return (
    <>
      <PageHeader
        titulo={projeto.nome}
        texto="As alterações vão para o site assim que você salvar."
        acao={
          <Badge tone={projeto.status === 'publicado' ? 'brand' : 'neutral'} dot>
            {PROJECT_STATUS[projeto.status]}
          </Badge>
        }
      />
      <ProjetoForm projeto={projeto} biblioteca={biblioteca} />
    </>
  )
}
