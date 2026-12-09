import 'server-only'
import { requireDb } from '@/lib/db'
import type { ItemMidia } from '@/components/admin/media-field'
import { comoListaDeTexto } from '@/lib/utils'
import type { Project, ProjectNature, ProjectStatus, ShowcaseLayout } from '@/lib/types'

/** Imagens disponiveis para escolha nos formularios do painel. */
export async function bibliotecaDeMidia(limite = 120): Promise<ItemMidia[]> {
  const db = requireDb()
  const assets = await db.mediaAsset.findMany({
    orderBy: { criadoEm: 'desc' },
    take: limite,
    select: { url: true, alt: true, nomeArquivo: true },
  })
  return assets
}

/** Projeto completo para edicao, incluindo rascunho e arquivado. */
export async function projetoParaEdicao(slug: string): Promise<Project | null> {
  const db = requireDb()
  const row = await db.project.findUnique({
    where: { slug },
    include: { midias: { orderBy: { ordem: 'asc' } } },
  })
  if (!row) return null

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
