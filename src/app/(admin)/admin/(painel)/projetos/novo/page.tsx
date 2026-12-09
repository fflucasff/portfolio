import { PageHeader } from '@/components/admin/ui'
import { ProjetoForm } from '@/components/admin/projeto-form'
import { bibliotecaDeMidia } from '@/lib/admin/dados'
import { exigirAdmin } from '@/lib/admin/sessao'

export const dynamic = 'force-dynamic'

export default async function NovoProjetoPage() {
  await exigirAdmin()
  const biblioteca = await bibliotecaDeMidia()

  return (
    <>
      <PageHeader
        titulo="Novo projeto"
        texto="Salve como rascunho para revisar antes de publicar. Publicado aparece no site sem precisar de novo deploy."
      />
      <ProjetoForm biblioteca={biblioteca} />
    </>
  )
}
