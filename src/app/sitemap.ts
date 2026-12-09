import type { MetadataRoute } from 'next'
import { getProducts, getProjects, getServices } from '@/lib/content'
import { siteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const agora = new Date()

  const fixas: MetadataRoute.Sitemap = ([
    { url: `${siteUrl}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/solucoes`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/projetos`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/labs`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/sobre`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contato`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/iniciar-projeto`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/links`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${siteUrl}/privacidade`, changeFrequency: 'yearly', priority: 0.3 },
  ] as const).map((item) => ({ ...item, lastModified: agora }))

  const [projetos, produtos] = await Promise.all([getProjects(), getProducts()])

  const servicos: MetadataRoute.Sitemap = getServices().map((s) => ({
    url: `${siteUrl}/solucoes/${s.slug}`,
    lastModified: agora,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const paginasProjetos: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: `${siteUrl}/projetos/${p.slug}`,
    lastModified: p.publicadoEm ? new Date(p.publicadoEm) : agora,
    changeFrequency: 'monthly',
    priority: p.destaque ? 0.8 : 0.6,
  }))

  const paginasProdutos: MetadataRoute.Sitemap = produtos.map((p) => ({
    url: `${siteUrl}/labs#${p.slug}`,
    lastModified: agora,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  return [...fixas, ...servicos, ...paginasProjetos, ...paginasProdutos]
}
