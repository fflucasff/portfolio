import type { Metadata } from 'next'
import { env } from './env'
import { siteSettings } from '@/content/site'

export const siteUrl = env.siteUrl

export function absoluta(caminho: string): string {
  if (/^https?:\/\//.test(caminho)) return caminho
  return new URL(caminho, siteUrl).toString()
}

/** Metadata de uma pagina interna, com canonical e Open Graph completos. */
export function metadataDePagina({
  titulo,
  descricao,
  caminho,
  imagem,
  tipo = 'website',
  publicadoEm,
  noIndex = false,
}: {
  titulo: string
  descricao: string
  caminho: string
  imagem?: string
  tipo?: 'website' | 'article'
  publicadoEm?: string
  noIndex?: boolean
}): Metadata {
  const url = absoluta(caminho)
  const og = absoluta(imagem ?? '/img/og-default.png')

  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: tipo,
      url,
      title: titulo,
      description: descricao,
      siteName: siteSettings.empresaNome,
      locale: 'pt_BR',
      images: [{ url: og, width: 1200, height: 630, alt: titulo }],
      ...(publicadoEm ? { publishedTime: publicadoEm } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: titulo,
      description: descricao,
      images: [og],
    },
  }
}

// --------------------------------------------------------- dados estruturados

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organizacao`,
    name: siteSettings.empresaNome,
    url: siteUrl,
    logo: absoluta('/brand/lff-simbolo-acid.svg'),
    description: siteSettings.descricao,
    slogan: siteSettings.slogan,
    foundingDate: siteSettings.fundadaEm,
    founder: {
      '@type': 'Person',
      name: 'Lucas Figueiredo Fernandes',
      jobTitle: 'Fundador e CEO',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteSettings.cidade,
      addressRegion: siteSettings.estado,
      addressCountry: siteSettings.pais,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: siteSettings.email,
      availableLanguage: ['Portuguese'],
    },
    sameAs: [siteSettings.github, siteSettings.linkedin].filter(Boolean),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: siteSettings.empresaNome,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${siteUrl}/#organizacao` },
  }
}

export function serviceSchema(servico: {
  nome: string
  resumo: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: servico.nome,
    description: servico.resumo,
    url: absoluta(`/solucoes/${servico.slug}`),
    provider: { '@id': `${siteUrl}/#organizacao` },
    areaServed: { '@type': 'Country', name: 'Brasil' },
  }
}

export function breadcrumbSchema(itens: { nome: string; caminho: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: absoluta(item.caminho),
    })),
  }
}

export function faqSchema(itens: { pergunta: string; resposta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: itens.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: item.resposta },
    })),
  }
}

export function creativeWorkSchema(projeto: {
  nome: string
  resumo: string
  slug: string
  capa: string
  ano: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: projeto.nome,
    description: projeto.resumo,
    url: absoluta(`/projetos/${projeto.slug}`),
    image: absoluta(projeto.capa),
    dateCreated: projeto.ano,
    creator: { '@id': `${siteUrl}/#organizacao` },
  }
}

/** Serializa JSON-LD com escape de `<`, para nao fechar a tag script. */
export function jsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, '\u003c')
}
