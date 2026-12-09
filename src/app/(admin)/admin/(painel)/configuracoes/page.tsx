import { PageHeader } from '@/components/admin/ui'
import { ConfiguracoesForm } from '@/components/admin/configuracoes-form'
import { getSettings } from '@/lib/content'
import { exigirAdmin } from '@/lib/admin/sessao'

export const dynamic = 'force-dynamic'

export default async function ConfiguracoesPage() {
  await exigirAdmin()
  const settings = await getSettings()

  return (
    <>
      <PageHeader
        titulo="Configurações"
        texto="Informações institucionais usadas no site inteiro. Salvar publica na hora."
      />
      <ConfiguracoesForm settings={settings} />
    </>
  )
}
