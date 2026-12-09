/**
 * Tipos de dominio da LFF Industries 3.0.
 *
 * Estes tipos sao a fronteira entre o banco (Prisma) e a interface. O site le
 * sempre por estes tipos, venha o dado do MySQL ou do conteudo versionado em
 * `src/content`, que e o fallback quando o banco nao esta configurado.
 */

export const PROJECT_STATUS = {
  rascunho: 'Rascunho',
  publicado: 'Publicado',
  arquivado: 'Arquivado',
} as const
export type ProjectStatus = keyof typeof PROJECT_STATUS

export const PROJECT_NATURE = {
  comercial: 'Projeto comercial',
  autoral: 'Projeto autoral',
  academico: 'Projeto academico',
  conceitual: 'Estudo conceitual',
  confidencial: 'Projeto confidencial',
  saas: 'Produto SaaS',
} as const
export type ProjectNature = keyof typeof PROJECT_NATURE

/** Rotulo curto, para etiqueta de card. */
export const PROJECT_NATURE_SHORT: Record<ProjectNature, string> = {
  comercial: 'Cliente',
  autoral: 'Autoral',
  academico: 'Academico',
  conceitual: 'Conceitual',
  confidencial: 'Confidencial',
  saas: 'SaaS',
}

export const SHOWCASE_LAYOUT = {
  'desktop-showcase': 'Desktop isolado',
  'desktop-mobile': 'Desktop e mobile',
  'browser-window': 'Janela de navegador',
  'full-width': 'Captura em largura total',
  'floating-interfaces': 'Interfaces flutuantes',
  'editorial-gallery': 'Galeria editorial',
  'dashboard-showcase': 'Dashboard',
} as const
export type ShowcaseLayout = keyof typeof SHOWCASE_LAYOUT

export type ProjectMedia = {
  url: string
  alt: string
  caption?: string
  kind: 'capa' | 'desktop' | 'mobile' | 'tablet' | 'galeria'
  width?: number
  height?: number
}

export type Project = {
  slug: string
  nome: string
  /** Cliente so aparece quando a divulgacao foi autorizada. */
  cliente?: string
  segmento: string
  categoria: string
  natureza: ProjectNature
  status: ProjectStatus
  ano: string
  destaque: boolean
  /** Ordem entre os destaques. Menor aparece primeiro. */
  ordem: number
  resumo: string
  descricao?: string
  contexto?: string
  participacao?: string
  problema?: string
  solucao?: string
  decisao?: string
  resultado?: string
  funcionalidades: string[]
  tecnologias: string[]
  url?: string
  demoUrl?: string
  repoUrl?: string
  capa: string
  capaAlt: string
  layout: ShowcaseLayout
  /** Cor de destaque do proprio projeto, preservando a identidade original. */
  corDestaque?: string
  galeria: ProjectMedia[]
  seoTitle?: string
  seoDescription?: string
  ogImage?: string
  publicadoEm?: string
}

export type Service = {
  slug: string
  nome: string
  /** Uma linha, usada em card e em meta description. */
  resumo: string
  titulo: string
  intro: string
  /** O problema concreto que o servico resolve, na voz do cliente. */
  problema: string[]
  entregas: string[]
  processo: { titulo: string; texto: string }[]
  tecnologias: string[]
  perguntas: { pergunta: string; resposta: string }[]
  ctaTexto: string
  ordem: number
  icone: string
}

export const PRODUCT_STAGE = {
  conceito: 'Conceito',
  desenvolvimento: 'Em desenvolvimento',
  beta: 'Beta',
  producao: 'Em producao',
  pausado: 'Pausado',
} as const
export type ProductStage = keyof typeof PRODUCT_STAGE

export type Product = {
  slug: string
  nome: string
  tagline: string
  descricao: string
  problema: string
  publico: string
  estagio: ProductStage
  url?: string
  capa?: string
  capaAlt?: string
  tecnologias: string[]
  ordem: number
  publicado: boolean
}

export type Stat = {
  chave: string
  prefixo?: string
  valor: string
  sufixo?: string
  titulo: string
  descricao: string
  ordem: number
  visivel: boolean
}

export type FaqItem = { pergunta: string; resposta: string }

export type SiteSettings = {
  empresaNome: string
  slogan: string
  assinatura: string
  descricao: string
  email: string
  whatsapp: string
  whatsappTexto: string
  cidade: string
  estado: string
  pais: string
  fundadaEm: string
  github: string
  linkedin: string
  instagram?: string
  seoTitle: string
  seoDescription: string
  gaId?: string
  gtmId?: string
}

export const LEAD_STATUS = {
  novo: 'Novo',
  contato: 'Em contato',
  qualificado: 'Qualificado',
  proposta: 'Proposta enviada',
  negociacao: 'Negociacao',
  fechado: 'Fechado',
  perdido: 'Perdido',
} as const
export type LeadStatus = keyof typeof LEAD_STATUS
