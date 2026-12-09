import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { MetricCard, PageHeader, Painel, Td, Th, TabelaVazia } from '@/components/admin/ui'
import { Badge } from '@/components/ui/badge'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import { LEAD_STATUS } from '@/lib/types'
import { formatarDataHora } from '@/lib/utils'

export const dynamic = 'force-dynamic'

/**
 * Dashboard.
 *
 * Todo numero vem de uma contagem no banco. Nao ha metrica de exemplo, e
 * quando nao existe integracao para um dado, o bloco simplesmente nao aparece.
 */
export default async function DashboardPage() {
  await exigirAdmin()
  const db = requireDb()

  const [
    publicados,
    rascunhos,
    arquivados,
    produtos,
    leadsTotal,
    leadsNovos,
    leadsRecentes,
    atividades,
    porOrigem,
  ] = await Promise.all([
    db.project.count({ where: { status: 'publicado' } }),
    db.project.count({ where: { status: 'rascunho' } }),
    db.project.count({ where: { status: 'arquivado' } }),
    db.product.count({ where: { publicado: true } }),
    db.lead.count(),
    db.lead.count({ where: { status: 'novo' } }),
    db.lead.findMany({ orderBy: { criadoEm: 'desc' }, take: 6 }),
    db.auditLog.findMany({ orderBy: { criadoEm: 'desc' }, take: 8, include: { user: true } }),
    db.lead.groupBy({ by: ['utmSource'], _count: { _all: true }, orderBy: { _count: { id: 'desc' } }, take: 5 }),
  ])

  return (
    <>
      <PageHeader
        titulo="Dashboard"
        texto="Tudo nesta tela vem do banco de dados deste site. Nenhum número é estimado."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard rotulo="Projetos publicados" valor={publicados} nota="Visíveis no site" />
        <MetricCard rotulo="Rascunhos" valor={rascunhos} nota={`${arquivados} arquivado(s)`} />
        <MetricCard rotulo="Produtos no Labs" valor={produtos} nota="Publicados" />
        <MetricCard rotulo="Leads" valor={leadsTotal} nota={`${leadsNovos} sem contato ainda`} />
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <Painel>
          <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
            <h2 className="t-h4">Leads recentes</h2>
            <Link
              href="/admin/leads"
              className="t-label inline-flex items-center gap-1 text-ink-muted hover:text-brand-ink"
            >
              Ver todos
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr>
                  <Th>Nome</Th>
                  <Th>Solução</Th>
                  <Th>Status</Th>
                  <Th>Recebido</Th>
                </tr>
              </thead>
              <tbody>
                {leadsRecentes.length === 0 ? (
                  <TabelaVazia texto="Nenhum lead recebido ainda. O formulário grava aqui assim que alguém enviar." />
                ) : (
                  leadsRecentes.map((lead) => (
                    <tr key={lead.id}>
                      <Td>
                        <Link href={`/admin/leads/${lead.id}`} className="text-ink hover:text-brand-ink">
                          {lead.nome}
                        </Link>
                        <span className="block t-caption text-ink-faint">{lead.empresa ?? '—'}</span>
                      </Td>
                      <Td className="font-mono text-ink-muted">{lead.servico}</Td>
                      <Td>
                        <Badge tone={lead.status === 'novo' ? 'brand' : 'neutral'}>
                          {LEAD_STATUS[lead.status]}
                        </Badge>
                      </Td>
                      <Td className="text-ink-faint">{formatarDataHora(lead.criadoEm)}</Td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Painel>

        <div className="flex flex-col gap-8">
          <Painel>
            <div className="border-b border-border-subtle px-5 py-4">
              <h2 className="t-h4">Origem dos leads</h2>
            </div>
            <div className="p-5">
              {porOrigem.length === 0 ? (
                <p className="t-body-sm text-ink-muted">
                  Sem dados ainda. A origem aparece quando chegarem contatos com UTM.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {porOrigem.map((linha) => (
                    <li
                      key={linha.utmSource ?? 'direto'}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="t-body-sm font-mono text-ink-muted">
                        {linha.utmSource || 'direto'}
                      </span>
                      <span className="t-data text-ink">{linha._count._all}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Painel>

          <Painel>
            <div className="border-b border-border-subtle px-5 py-4">
              <h2 className="t-h4">Atividade administrativa</h2>
            </div>
            <div className="p-5">
              {atividades.length === 0 ? (
                <p className="t-body-sm text-ink-muted">Nenhuma ação registrada ainda.</p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {atividades.map((item) => (
                    <li key={item.id} className="flex flex-col gap-0.5">
                      <span className="t-body-sm text-ink">
                        <span className="font-mono text-brand-ink">{item.acao}</span>{' '}
                        {item.entidadeId ? (
                          <span className="text-ink-muted">{item.entidadeId}</span>
                        ) : null}
                      </span>
                      <span className="t-caption text-ink-faint">
                        {item.user?.nome ?? 'sistema'} · {formatarDataHora(item.criadoEm)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Painel>
        </div>
      </div>
    </>
  )
}
