import { z } from 'zod'

const texto = (max: number) => z.string().trim().max(max)
const obrigatorio = (min: number, max: number, campo: string) =>
  z
    .string()
    .trim()
    .min(min, `${campo} é obrigatório.`)
    .max(max, `${campo} ficou longo demais.`)

/** Aceita apenas http(s), para nao permitir javascript: nem data: em links. */
export const urlPublica = z
  .string()
  .trim()
  .max(400)
  .refine((v) => {
    if (v.length === 0) return true
    try {
      const u = new URL(v)
      return u.protocol === 'http:' || u.protocol === 'https:'
    } catch {
      return false
    }
  }, 'Informe um endereço comecando com http:// ou https://.')

/** Caminho interno (/img/...) ou URL http(s). Recusa esquemas perigosos. */
export const caminhoDeMidia = z
  .string()
  .trim()
  .max(400)
  .refine((v) => {
    if (v.length === 0) return true
    if (v.startsWith('/') && !v.startsWith('//')) return true
    try {
      const u = new URL(v)
      return u.protocol === 'http:' || u.protocol === 'https:'
    } catch {
      return false
    }
  }, 'Informe um caminho interno (/img/...) ou um endereço http(s).')

const whatsappBr = z
  .string()
  .trim()
  .min(10, 'Informe o WhatsApp com DDD.')
  .max(40)
  .refine((v) => (v.match(/\d/g) ?? []).length >= 10, 'O WhatsApp precisa ter DDD e número.')

// -------------------------------------------------------------- briefing

export const SERVICOS_BRIEFING = [
  'website',
  'landing-page',
  'sistema',
  'automacao',
  'inteligencia-artificial',
  'tracking',
  'infraestrutura',
  'outro',
] as const

export const briefingSchema = z.object({
  // Etapa 1
  servico: z.enum(SERVICOS_BRIEFING, { errorMap: () => ({ message: 'Escolha uma solução.' }) }),
  // Etapa 2
  empresa: texto(160).optional().default(''),
  segmento: texto(120).optional().default(''),
  siteAtual: urlPublica.optional().default(''),
  // Etapa 3
  descricao: obrigatorio(20, 4000, 'A descrição do problema'),
  objetivos: texto(2000).optional().default(''),
  funcionalidades: texto(2000).optional().default(''),
  // Etapa 4
  orcamento: texto(60).optional().default(''),
  prazo: texto(60).optional().default(''),
  urgencia: texto(40).optional().default(''),
  // Etapa 5
  nome: obrigatorio(2, 160, 'O nome'),
  whatsapp: whatsappBr,
  email: z.string().trim().email('Informe um e-mail válido.').max(190),
  preferencia: z.enum(['whatsapp', 'email', 'qualquer']).default('whatsapp'),
  privacidade: z.literal(true, {
    errorMap: () => ({ message: 'É preciso concordar com a política de privacidade.' }),
  }),
  // Antiabuso: campo oculto que humano nao preenche. O schema aceita qualquer
  // valor; quem decide e a rota, que responde 200 sem gravar. Recusar aqui
  // avisaria ao robo que a armadilha foi detectada.
  website: texto(200).optional().default(''),
  // Atribuicao
  origemUrl: texto(500).optional().default(''),
  referrer: texto(500).optional().default(''),
  utmSource: texto(120).optional().default(''),
  utmMedium: texto(120).optional().default(''),
  utmCampaign: texto(120).optional().default(''),
  utmTerm: texto(120).optional().default(''),
  utmContent: texto(120).optional().default(''),
})

export type BriefingInput = z.infer<typeof briefingSchema>

/** Contato curto da pagina /contato. Vira lead com o mesmo tratamento. */
export const contatoSchema = z.object({
  nome: obrigatorio(2, 160, 'O nome'),
  email: z.string().trim().email('Informe um e-mail válido.').max(190),
  whatsapp: whatsappBr,
  empresa: texto(160).optional().default(''),
  descricao: obrigatorio(10, 4000, 'A mensagem'),
  privacidade: z.literal(true, {
    errorMap: () => ({ message: 'É preciso concordar com a política de privacidade.' }),
  }),
  website: texto(200).optional().default(''),
  origemUrl: texto(500).optional().default(''),
  referrer: texto(500).optional().default(''),
  utmSource: texto(120).optional().default(''),
  utmMedium: texto(120).optional().default(''),
  utmCampaign: texto(120).optional().default(''),
  utmTerm: texto(120).optional().default(''),
  utmContent: texto(120).optional().default(''),
})

// ----------------------------------------------------------------- login

export const loginSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido.').max(190),
  senha: z.string().min(8, 'A senha tem ao menos 8 caracteres.').max(200),
})

// -------------------------------------------------------------- projetos

const listaDeTexto = z
  .union([z.string(), z.array(z.string())])
  .transform((v) =>
    (Array.isArray(v) ? v : v.split('\n'))
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .slice(0, 40),
  )

export const projetoSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, 'O slug é obrigatório.')
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use apenas letras minúsculas, números e hifens.'),
  nome: obrigatorio(2, 160, 'O nome do projeto'),
  cliente: texto(160).optional().default(''),
  segmento: obrigatorio(2, 120, 'O segmento'),
  categoria: obrigatorio(2, 120, 'A categoria'),
  natureza: z.enum(['comercial', 'autoral', 'academico', 'conceitual', 'confidencial', 'saas']),
  status: z.enum(['rascunho', 'publicado', 'arquivado']),
  ano: z.string().trim().regex(/^\d{4}$/, 'Informe o ano com quatro dígitos.'),
  destaque: z.coerce.boolean().default(false),
  ordem: z.coerce.number().int().min(0).max(999).default(100),
  resumo: obrigatorio(10, 400, 'O resumo'),
  descricao: texto(8000).optional().default(''),
  contexto: texto(4000).optional().default(''),
  participacao: texto(2000).optional().default(''),
  problema: texto(4000).optional().default(''),
  solucao: texto(4000).optional().default(''),
  decisao: texto(4000).optional().default(''),
  resultado: texto(4000).optional().default(''),
  funcionalidades: listaDeTexto.optional().default([]),
  tecnologias: listaDeTexto.optional().default([]),
  url: urlPublica.optional().default(''),
  demoUrl: urlPublica.optional().default(''),
  repoUrl: urlPublica.optional().default(''),
  capa: caminhoDeMidia.refine((v) => v.length > 0, 'A imagem de capa é obrigatória.'),
  capaAlt: obrigatorio(5, 300, 'O texto alternativo da capa'),
  layout: z.enum([
    'desktop-showcase',
    'desktop-mobile',
    'browser-window',
    'full-width',
    'floating-interfaces',
    'editorial-gallery',
    'dashboard-showcase',
  ]),
  corDestaque: z
    .string()
    .trim()
    .max(16)
    .refine((v) => v.length === 0 || /^#[0-9a-fA-F]{3,8}$/.test(v), 'Use uma cor em hexadecimal.')
    .optional()
    .default(''),
  seoTitle: texto(200).optional().default(''),
  seoDescription: texto(300).optional().default(''),
  ogImage: caminhoDeMidia.optional().default(''),
})

export type ProjetoInput = z.infer<typeof projetoSchema>

// -------------------------------------------------------------- produtos

export const produtoSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use apenas letras minúsculas, números e hifens.'),
  nome: obrigatorio(2, 160, 'O nome'),
  tagline: obrigatorio(5, 300, 'A chamada'),
  descricao: obrigatorio(10, 4000, 'A descrição'),
  problema: obrigatorio(10, 2000, 'O problema que resolve'),
  publico: obrigatorio(3, 300, 'O público-alvo'),
  estagio: z.enum(['conceito', 'desenvolvimento', 'beta', 'producao', 'pausado']),
  url: urlPublica.optional().default(''),
  capa: caminhoDeMidia.optional().default(''),
  capaAlt: texto(300).optional().default(''),
  tecnologias: listaDeTexto.optional().default([]),
  ordem: z.coerce.number().int().min(0).max(999).default(100),
  publicado: z.coerce.boolean().default(false),
})

// ----------------------------------------------------------- indicadores

export const statSchema = z.object({
  chave: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Use apenas letras minúsculas, números e hifens.'),
  prefixo: texto(16).optional().default(''),
  valor: obrigatorio(1, 40, 'O valor'),
  sufixo: texto(24).optional().default(''),
  titulo: obrigatorio(2, 120, 'O titulo'),
  descricao: obrigatorio(10, 400, 'A descrição, que e a fonte do número,'),
  ordem: z.coerce.number().int().min(0).max(999).default(100),
  visivel: z.coerce.boolean().default(true),
})

// ------------------------------------------------------------ institucional

export const settingsSchema = z.object({
  empresaNome: obrigatorio(2, 120, 'O nome da empresa'),
  slogan: obrigatorio(2, 160, 'O slogan'),
  assinatura: obrigatorio(2, 160, 'A assinatura'),
  descricao: obrigatorio(20, 600, 'A descrição institucional'),
  email: z.string().trim().email('Informe um e-mail válido.').max(190),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\d{12,15}$/, 'Informe o número com código do país e DDD, apenas dígitos.'),
  whatsappTexto: obrigatorio(5, 300, 'A mensagem inicial do WhatsApp'),
  cidade: obrigatorio(2, 120, 'A cidade'),
  estado: obrigatorio(2, 2, 'O estado'),
  pais: obrigatorio(2, 2, 'O país'),
  fundadaEm: z.string().trim().regex(/^\d{4}$/, 'Informe o ano com quatro dígitos.'),
  github: urlPublica.optional().default(''),
  linkedin: urlPublica.optional().default(''),
  instagram: urlPublica.optional().default(''),
  seoTitle: obrigatorio(10, 200, 'O titulo de SEO'),
  seoDescription: obrigatorio(50, 300, 'A meta description'),
})

// ------------------------------------------------------------------ leads

export const leadStatusSchema = z.enum([
  'novo',
  'contato',
  'qualificado',
  'proposta',
  'negociacao',
  'fechado',
  'perdido',
])

export const leadNotaSchema = z.object({
  texto: obrigatorio(2, 4000, 'A observacao'),
})

/** Erros do Zod no formato que os formularios do painel consomem. */
export function erroDeCampo(erro: z.ZodError): Record<string, string> {
  const saida: Record<string, string> = {}
  for (const issue of erro.issues) {
    const campo = issue.path.join('.') || 'form'
    if (!saida[campo]) saida[campo] = issue.message
  }
  return saida
}
