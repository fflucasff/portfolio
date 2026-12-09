import { unstable_cache } from 'next/cache'
import type { Prisma } from '@prisma/client'
import { prisma } from './db'
import { comoListaDeTexto } from './utils'
import { projects as projetosVersionados } from '@/content/projects'
import { services as servicosVersionados } from '@/content/services'
import {
  faq as faqVersionado,
  fundador as fundadorVersionado,
  products as produtosVersionados,
  siteSettings as settingsVersionados,
  stats as statsVersionados,
} from '@/content/site'
import type {
  Product,
  Project,
  ProjectNature,
  ProjectStatus,
  Service,
  ShowcaseLayout,
  SiteSettings,
  Stat,
} from './types'

export const CACHE_TAGS = {
  projects: 'lff:projects',
  products: 'lff:products',
  settings: 'lff:settings',
  stats: 'lff:stats',
} as const

// ------------------------------------------------------------------ mapas

/** Linha de projeto com as midias, como o Prisma devolve. */
type PrismaProject = Prisma.ProjectGetPayload<{ include: { midias: true } }>

function mapProject(row: PrismaProject): Project {
  return {
    slug: row.slug,
    nome: row.nome,
    cliente: row.cliente ?? undefined,
    segmento: row.segmento,
    categoria: row.categoria,
    natureza: row.natureza as ProjectNature,
    status: row.status as ProjectStatus,
    ano: row.ano,
    destaque: row.destaque,
    ordem: row.ordem,
    resumo: row.resumo,
    descricao: row.descricao ?? undefined,
    contexto: row.contexto ?? undefined,
    participacao: row.participacao ?? undefined,
    problema: row.problema ?? undefined,
    solucao: row.solucao ?? undefined,
    decisao: row.decisao ?? undefined,
    resultado: row.resultado ?? undefined,
    funcionalidades: comoListaDeTexto(row.funcionalidades),
    tecnologias: comoListaDeTexto(row.tecnologias),
    url: row.url ?? undefined,
    demoUrl: row.demoUrl ?? undefined,
    repoUrl: row.repoUrl ?? undefined,
    capa: row.capa,
    capaAlt: row.capaAlt,
    layout: row.layout as ShowcaseLayout,
    corDestaque: row.corDestaque ?? undefined,
    galeria: row.midias.map((m) => ({
      url: m.url,
      alt: m.alt,
      caption: m.caption ?? undefined,
      kind: m.kind as 'capa' | 'desktop' | 'mobile' | 'tablet' | 'galeria',
      width: m.largura ?? undefined,
      height: m.altura ?? undefined,
    })),
    seoTitle: row.seoTitle ?? undefined,
    seoDescription: row.seoDescription ?? undefined,
    ogImage: row.ogImage ?? undefined,
    publicadoEm: row.publicadoEm?.toISOString(),
  }
}

// --------------------------------------------------------------- projetos

async function lerProjetosPublicados(): Promise<Project[]> {
  if (!prisma) {
    return projetosVersionados
      .filter((p) => p.status === 'publicado')
      .sort((a, b) => a.ordem - b.ordem)
  }
  const rows = await prisma.project.findMany({
    where: { status: 'publicado' },
    include: { midias: { orderBy: { ordem: 'asc' } } },
    orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
  })
  return rows.map(mapProject)
}

/** Projetos publicados, com cache invalidado a cada escrita no painel. */
export const getProjects = unstable_cache(lerProjetosPublicados, ['lff-projects'], {
  tags: [CACHE_TAGS.projects],
  revalidate: 300,
})

export async function getProject(slug: string): Promise<Project | null> {
  const todos = await getProjects()
  return todos.find((p) => p.slug === slug) ?? null
}

export async function getFeaturedProjects(limite = 6): Promise<Project[]> {
  const todos = await getProjects()
  const destaques = todos.filter((p) => p.destaque).sort((a, b) => a.ordem - b.ordem)
  return destaques.length > 0 ? destaques.slice(0, limite) : todos.slice(0, limite)
}

/** Projetos relacionados: mesmo segmento primeiro, depois mesma natureza. */
export async function getRelatedProjects(slug: string, limite = 3): Promise<Project[]> {
  const todos = await getProjects()
  const atual = todos.find((p) => p.slug === slug)
  if (!atual) return []
  const resto = todos.filter((p) => p.slug !== slug)
  const pontuar = (p: Project) =>
    (p.segmento === atual.segmento ? 2 : 0) + (p.natureza === atual.natureza ? 1 : 0)
  return [...resto].sort((a, b) => pontuar(b) - pontuar(a)).slice(0, limite)
}

// --------------------------------------------------------------- produtos

async function lerProdutos(): Promise<Product[]> {
  if (!prisma) {
    return produtosVersionados.filter((p) => p.publicado).sort((a, b) => a.ordem - b.ordem)
  }
  const rows = await prisma.product.findMany({
    where: { publicado: true },
    orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
  })
  return rows.map((row) => ({
    slug: row.slug,
    nome: row.nome,
    tagline: row.tagline,
    descricao: row.descricao,
    problema: row.problema,
    publico: row.publico,
    estagio: row.estagio as Product['estagio'],
    url: row.url ?? undefined,
    capa: row.capa ?? undefined,
    capaAlt: row.capaAlt ?? undefined,
    tecnologias: comoListaDeTexto(row.tecnologias),
    ordem: row.ordem,
    publicado: row.publicado,
  }))
}

export const getProducts = unstable_cache(lerProdutos, ['lff-products'], {
  tags: [CACHE_TAGS.products],
  revalidate: 300,
})

// ------------------------------------------------------------- indicadores

async function lerStats(): Promise<Stat[]> {
  if (!prisma) {
    return statsVersionados.filter((s) => s.visivel).sort((a, b) => a.ordem - b.ordem)
  }
  const rows = await prisma.statItem.findMany({
    where: { visivel: true },
    orderBy: { ordem: 'asc' },
  })
  if (rows.length === 0) {
    return statsVersionados.filter((s) => s.visivel).sort((a, b) => a.ordem - b.ordem)
  }
  return rows.map((row) => ({
    chave: row.chave,
    prefixo: row.prefixo ?? undefined,
    valor: row.valor,
    sufixo: row.sufixo ?? undefined,
    titulo: row.titulo,
    descricao: row.descricao,
    ordem: row.ordem,
    visivel: row.visivel,
  }))
}

export const getStats = unstable_cache(lerStats, ['lff-stats'], {
  tags: [CACHE_TAGS.stats],
  revalidate: 300,
})

// ------------------------------------------------------------ configuracao

async function lerSettings(): Promise<SiteSettings> {
  if (!prisma) return settingsVersionados
  const rows = await prisma.siteSetting.findMany()
  if (rows.length === 0) return settingsVersionados
  const mapa = new Map(rows.map((r) => [r.chave, r.valor]))
  const resultado: Record<string, string> = { ...settingsVersionados } as never
  for (const [chave, valor] of mapa) {
    if (valor.trim().length > 0) resultado[chave] = valor
  }
  return resultado as unknown as SiteSettings
}

export const getSettings = unstable_cache(lerSettings, ['lff-settings'], {
  tags: [CACHE_TAGS.settings],
  revalidate: 300,
})

// ---------------------------------------------------- conteudo versionado

export function getServices(): Service[] {
  return [...servicosVersionados].sort((a, b) => a.ordem - b.ordem)
}

export function getService(slug: string): Service | null {
  return servicosVersionados.find((s) => s.slug === slug) ?? null
}

export function getFaq() {
  return faqVersionado
}

export function getFundador() {
  return fundadorVersionado
}
