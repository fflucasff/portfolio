import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Mail, MessageCircle } from 'lucide-react'
import { PageHeader, Painel } from '@/components/admin/ui'
import { FormNota, StatusLead } from '@/components/admin/lead-controles'
import { Button } from '@/components/ui/button'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import type { LeadStatus } from '@/lib/types'
import { formatarDataHora } from '@/lib/utils'

export const dynamic = 'force-dynamic'

function Campo({ rotulo, valor }: { rotulo: string; valor?: string | null }) {
  if (!valor) return null
  return (
    <div>
      <dt className="t-label text-ink-faint">{rotulo}</dt>
      <dd className="t-body-sm text-ink mt-1 whitespace-pre-line">{valor}</dd>
    </div>
  )
}

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await exigirAdmin()
  const { id } = await params
  const db = requireDb()

  const lead = await db.lead.findUnique({
    where: { id },
    include: { notas: { orderBy: { criadoEm: 'desc' }, include: { autor: true } } },
  })
  if (!lead) notFound()

  const whatsapp = `https://wa.me/${lead.whatsapp.replace(/\D/g, '')}`

  return (
    <>
      <Link
        href="/admin/leads"
        className="t-body-sm mb-6 inline-flex items-center gap-2 text-ink-muted hover:text-ink"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Voltar para leads
      </Link>

      <PageHeader titulo={lead.nome} texto={`Recebido em ${formatarDataHora(lead.criadoEm)}`} />

      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-8">
          <Painel>
            <div className="border-b border-border-subtle px-6 py-4">
              <h2 className="t-h4">O que foi pedido</h2>
            </div>
            <dl className="flex flex-col gap-5 p-6">
              <Campo rotulo="Solução procurada" valor={lead.servico} />
              <Campo rotulo="Descrição do problema" valor={lead.descricao} />
              <Campo rotulo="Objetivos" valor={lead.objetivos} />
              <Campo rotulo="Funcionalidades desejadas" valor={lead.funcionalidades} />
              <Campo rotulo="Faixa de investimento" valor={lead.orcamento} />
              <Campo rotulo="Prazo" valor={lead.prazo} />
              <Campo rotulo="Urgência" valor={lead.urgencia} />
            </dl>
          </Painel>

          <Painel>
            <div className="border-b border-border-subtle px-6 py-4">
              <h2 className="t-h4">Observações</h2>
            </div>
            <div className="p-6">
              <FormNota leadId={lead.id} />

              {lead.notas.length > 0 ? (
                <ul className="mt-8 flex flex-col gap-5 border-t border-border-subtle pt-6">
                  {lead.notas.map((nota) => (
                    <li key={nota.id}>
                      <p className="t-body-sm whitespace-pre-line text-ink">{nota.texto}</p>
                      <p className="t-caption text-ink-faint mt-1">
                        {nota.autor?.nome ?? 'sistema'} · {formatarDataHora(nota.criadoEm)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Painel>
        </div>

        <div className="flex flex-col gap-8">
          <Painel>
            <div className="border-b border-border-subtle px-6 py-4">
              <h2 className="t-h4">Contato</h2>
            </div>
            <div className="flex flex-col gap-5 p-6">
              <StatusLead id={lead.id} status={lead.status as LeadStatus} />

              <dl className="flex flex-col gap-4">
                <Campo rotulo="E-mail" valor={lead.email} />
                <Campo rotulo="WhatsApp" valor={lead.whatsapp} />
                <Campo rotulo="Prefere ser contatado por" valor={lead.preferencia} />
                <Campo rotulo="Empresa" valor={lead.empresa} />
                <Campo rotulo="Segmento" valor={lead.segmento} />
                <Campo rotulo="Site atual" valor={lead.siteAtual} />
              </dl>

              <div className="flex flex-col gap-3">
                <Button
                  href={whatsapp}
                  variant="primary"
                  icon={<MessageCircle size={16} aria-hidden="true" />}
                >
                  Responder no WhatsApp
                </Button>
                <Button
                  href={`mailto:${lead.email}`}
                  variant="secondary"
                  icon={<Mail size={16} aria-hidden="true" />}
                >
                  Responder por e-mail
                </Button>
              </div>
            </div>
          </Painel>

          <Painel>
            <div className="border-b border-border-subtle px-6 py-4">
              <h2 className="t-h4">Origem</h2>
            </div>
            <dl className="flex flex-col gap-4 p-6">
              <Campo rotulo="Página de entrada" valor={lead.origemUrl} />
              <Campo rotulo="Site de referência" valor={lead.referrer} />
              <Campo rotulo="utm_source" valor={lead.utmSource} />
              <Campo rotulo="utm_medium" valor={lead.utmMedium} />
              <Campo rotulo="utm_campaign" valor={lead.utmCampaign} />
              <Campo rotulo="utm_term" valor={lead.utmTerm} />
              <Campo rotulo="utm_content" valor={lead.utmContent} />
              {!lead.utmSource && !lead.referrer ? (
                <p className="t-body-sm text-ink-muted">Entrada direta, sem parâmetros de campanha.</p>
              ) : null}
            </dl>
          </Painel>
        </div>
      </div>
    </>
  )
}
