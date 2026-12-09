import { describe, expect, it } from 'vitest'
import { projects } from '@/content/projects'
import { services } from '@/content/services'
import { faq, products, siteSettings, stats } from '@/content/site'

describe('conteudo versionado', () => {
  it('migrou todos os projetos da base anterior', () => {
    expect(projects.length).toBeGreaterThanOrEqual(15)
  })

  it('nao repete slug', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('todo projeto tem capa, texto alternativo e resumo', () => {
    for (const p of projects) {
      expect(p.capa, p.slug).toMatch(/^\//)
      expect(p.capaAlt.length, p.slug).toBeGreaterThan(4)
      expect(p.resumo.length, p.slug).toBeGreaterThan(10)
    }
  })

  it('nenhum estudo conceitual aparece com cliente', () => {
    for (const p of projects) {
      if (p.natureza === 'conceitual' || p.natureza === 'autoral' || p.natureza === 'saas') {
        expect(p.cliente, p.slug).toBeUndefined()
      }
    }
  })

  it('destaques tem ordem unica', () => {
    const ordens = projects.filter((p) => p.destaque).map((p) => p.ordem)
    expect(new Set(ordens).size).toBe(ordens.length)
  })

  it('links externos usam https', () => {
    for (const p of projects) {
      for (const url of [p.url, p.demoUrl, p.repoUrl]) {
        if (url) expect(url, `${p.slug}: ${url}`).toMatch(/^https:\/\//)
      }
    }
  })
})

describe('copy comercial', () => {
  const textoDoSite = [
    JSON.stringify(projects),
    JSON.stringify(services),
    JSON.stringify(faq),
    JSON.stringify(stats),
    JSON.stringify(products),
    JSON.stringify(siteSettings),
  ].join(' ')

  it('nao publica preco fixo em nenhum lugar', () => {
    // Decisao de escopo: nenhum valor comercial no site.
    expect(textoDoSite).not.toMatch(/R\$\s?\d/)
    expect(textoDoSite.toLowerCase()).not.toContain('a partir de r$')
  })

  it('nao promete prazo fixo nao autorizado', () => {
    expect(textoDoSite.toLowerCase()).not.toContain('7 dias úteis')
    expect(textoDoSite.toLowerCase()).not.toContain('7 dias uteis')
  })

  it('todo indicador declara a fonte do numero', () => {
    for (const s of stats) {
      expect(s.descricao.length, s.chave).toBeGreaterThan(20)
    }
  })

  it('o indicador de projetos atribui o numero ao fundador, nao a LFF', () => {
    const projetosStat = stats.find((s) => s.chave === 'projetos')
    expect(projetosStat?.descricao.toLowerCase()).toContain('fundador')
  })
})

describe('solucoes', () => {
  it('tem as oito frentes, com slug unico', () => {
    expect(services.length).toBe(8)
    expect(new Set(services.map((s) => s.slug)).size).toBe(8)
  })

  it('cada solucao tem problema, entregas e processo', () => {
    for (const s of services) {
      expect(s.problema.length, s.slug).toBeGreaterThan(0)
      expect(s.entregas.length, s.slug).toBeGreaterThan(2)
      expect(s.processo.length, s.slug).toBeGreaterThan(2)
    }
  })
})
