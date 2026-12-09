/**
 * Eventos de medicao do site.
 *
 * Nenhum identificador fica no codigo: GA4 e GTM so sao carregados quando
 * NEXT_PUBLIC_GA_ID ou NEXT_PUBLIC_GTM_ID existem no ambiente. Sem eles, as
 * chamadas abaixo apenas enfileiram no dataLayer, sem efeito.
 */
export const EVENTOS = [
  'service_view',
  'project_view',
  'product_view',
  'whatsapp_click',
  'contact_click',
  'briefing_start',
  'briefing_step_complete',
  'briefing_submit',
  'lead_created',
] as const

export type Evento = (typeof EVENTOS)[number]

type Parametros = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/** Empurra um evento para o dataLayer. Nao envia dado pessoal. */
export function track(evento: Evento, parametros: Parametros = {}): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event: evento, ...parametros })
}

/** UTMs e origem da sessao, lidos da URL e preservados em sessionStorage. */
export type Atribuicao = {
  origemUrl: string
  referrer: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmTerm: string
  utmContent: string
}

const CHAVE = 'lff:atribuicao'

export function capturarAtribuicao(): Atribuicao {
  const vazio: Atribuicao = {
    origemUrl: '',
    referrer: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmTerm: '',
    utmContent: '',
  }
  if (typeof window === 'undefined') return vazio

  try {
    const params = new URLSearchParams(window.location.search)
    const temUtm = ['utm_source', 'utm_medium', 'utm_campaign'].some((k) => params.get(k))
    const guardado = window.sessionStorage.getItem(CHAVE)

    if (!temUtm && guardado) {
      return { ...vazio, ...(JSON.parse(guardado) as Partial<Atribuicao>) }
    }

    const atual: Atribuicao = {
      origemUrl: window.location.href.slice(0, 500),
      referrer: document.referrer.slice(0, 500),
      utmSource: params.get('utm_source')?.slice(0, 120) ?? '',
      utmMedium: params.get('utm_medium')?.slice(0, 120) ?? '',
      utmCampaign: params.get('utm_campaign')?.slice(0, 120) ?? '',
      utmTerm: params.get('utm_term')?.slice(0, 120) ?? '',
      utmContent: params.get('utm_content')?.slice(0, 120) ?? '',
    }
    window.sessionStorage.setItem(CHAVE, JSON.stringify(atual))
    return atual
  } catch {
    return vazio
  }
}
