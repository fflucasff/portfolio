import Link from 'next/link'
import { Download, Search } from 'lucide-react'
import { PageHeader, Painel, TabelaVazia, Td, Th } from '@/components/admin/ui'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import { LEAD_STATUS, type LeadStatus } from '@/lib/types'
import { formatarDataHora } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>
}) {
  await exigirAdmin()
  const db = requireDb()
  const { q = '', status = '' } = await searchParams

  const termo = q.trim()
  const statusValido = Object.keys(LEAD_STATUS).includes(status) ? (status as LeadStatus) : undefined

  const leads = await db.lead.findMany({
    where: {
      ...(statusValido ? { status: statusValido } : {}),
      ...(termo
        ? {
            OR: [
              { nome: { contains: termo } },
              { email: { contains: termo } },
              { empresa: { contains: termo } },
              { whatsapp: { contains: termo } },
            ],
          }
        : {}),
    },
    orderBy: { criadoEm: 'desc' },
    take: 200,
  })

  return (
    <>
      <PageHeader
        titulo="Leads"
        texto="Contatos recebidos pelo briefing e pelo formulário de contato."
        acao={
          <Button
            href="/admin/leads/exportar"
            variant="secondary"
            icon={<Download size={16} aria-hidden="true" />}
          >
            Exportar CSV
          </Button>
        }
      />

      <form method="get" className="mb-6 flex flex-wrap items-end gap-4">
        <div className="flex min-w-[220px] flex-1 flex-col gap-2">
          <label htmlFor="q" className="t-label text-ink-muted">
            Buscar
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
            />
            <input
              id="q"
              name="q"
              defaultValue={termo}
              placeholder="Nome, e-mail, empresa ou WhatsApp"
              className="h-[44px] w-full rounded-sm border border-border bg-surface-sunken pl-10 pr-4 text-ink placeholder:text-ink-faint"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="t-label text-ink-muted">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={statusValido ?? ''}
            className="h-[44px] rounded-sm border border-border bg-surface-sunken px-4 text-ink"
          >
            <option value="">Todos</option>
            {Object.entries(LEAD_STATUS).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Filtrar</Button>
        {termo || statusValido ? (
          <Link href="/admin/leads" className="t-body-sm text-ink-muted hover:text-ink">
            Limpar
          </Link>
        ) : null}
      </form>

      <Painel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px]">
            <thead>
              <tr>
                <Th>Contato</Th>
                <Th>Solução</Th>
                <Th>Origem</Th>
                <Th>Status</Th>
                <Th>Recebido</Th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <TabelaVazia texto="Nenhum lead ainda. O formulário grava aqui assim que alguém enviar." />
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id}>
                    <Td>
                      <Link href={`/admin/leads/${lead.id}`} className="text-ink hover:text-brand-ink">
                        {lead.nome}
                      </Link>
                      <span className="block t-caption text-ink-faint">{lead.email}</span>
                      {lead.empresa ? (
                        <span className="block t-caption text-ink-faint">{lead.empresa}</span>
                      ) : null}
                    </Td>
                    <Td className="font-mono text-ink-muted">{lead.servico}</Td>
                    <Td className="t-caption text-ink-faint">
                      {lead.utmSource ? (
                        <>
                          {lead.utmSource}
                          {lead.utmCampaign ? ` · ${lead.utmCampaign}` : ''}
                        </>
                      ) : (
                        'direto'
                      )}
                    </Td>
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
    </>
  )
}
