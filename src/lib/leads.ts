import 'server-only'
import { requireDb } from './db'
import type { BriefingInput } from './validation'

export type LeadPersistido = { id: string; criadoEm: Date }

/** Grava o lead. Lanca quando nao ha banco: a confirmacao so vem apos persistir. */
export async function salvarLead(dados: BriefingInput): Promise<LeadPersistido> {
  const db = requireDb()
  const lead = await db.lead.create({
    data: {
      nome: dados.nome,
      email: dados.email.toLowerCase(),
      whatsapp: dados.whatsapp,
      preferencia: dados.preferencia,
      empresa: dados.empresa || null,
      segmento: dados.segmento || null,
      siteAtual: dados.siteAtual || null,
      servico: dados.servico,
      descricao: dados.descricao,
      objetivos: dados.objetivos || null,
      funcionalidades: dados.funcionalidades || null,
      orcamento: dados.orcamento || null,
      prazo: dados.prazo || null,
      urgencia: dados.urgencia || null,
      origemUrl: dados.origemUrl || null,
      referrer: dados.referrer || null,
      utmSource: dados.utmSource || null,
      utmMedium: dados.utmMedium || null,
      utmCampaign: dados.utmCampaign || null,
      utmTerm: dados.utmTerm || null,
      utmContent: dados.utmContent || null,
    },
    select: { id: true, criadoEm: true },
  })
  return lead
}
