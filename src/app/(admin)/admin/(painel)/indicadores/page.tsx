import { PageHeader } from '@/components/admin/ui'
import { IndicadorForm } from '@/components/admin/indicadores-form'
import { Alert } from '@/components/ui/alert'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import type { Stat } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function IndicadoresPage() {
  await exigirAdmin()
  const db = requireDb()
  const rows = await db.statItem.findMany({ orderBy: { ordem: 'asc' } })

  const stats: Stat[] = rows.map((r) => ({
    chave: r.chave,
    prefixo: r.prefixo ?? undefined,
    valor: r.valor,
    sufixo: r.sufixo ?? undefined,
    titulo: r.titulo,
    descricao: r.descricao,
    ordem: r.ordem,
    visivel: r.visivel,
  }))

  return (
    <>
      <PageHeader
        titulo="Indicadores de autoridade"
        texto="Aparecem logo depois da primeira dobra da home e na página Sobre."
      />

      <Alert tone="info" className="mb-8" titulo="Regra de honestidade">
        Todo indicador precisa de uma fonte escrita. Os números de experiência acumulada são do
        fundador, dentro e fora da LFF Industries, e a descrição deve deixar isso claro.
      </Alert>

      <div className="flex flex-col gap-6">
        {stats.map((stat) => (
          <IndicadorForm key={stat.chave} stat={stat} />
        ))}
      </div>

      <h2 className="t-h3 mb-4 mt-12">Novo indicador</h2>
      <IndicadorForm />
    </>
  )
}
