import { PageHeader } from '@/components/admin/ui'
import { ProdutoForm } from '@/components/admin/produto-form'
import { bibliotecaDeMidia } from '@/lib/admin/dados'
import { exigirAdmin } from '@/lib/admin/sessao'

export const dynamic = 'force-dynamic'

export default async function NovoProdutoPage() {
  await exigirAdmin()
  const biblioteca = await bibliotecaDeMidia()
  return (
    <>
      <PageHeader titulo="Novo produto" texto="Descreva o produto como ele é hoje, não como vai ficar." />
      <ProdutoForm biblioteca={biblioteca} />
    </>
  )
}
