/**
 * Seed idempotente.
 *
 * Roda com `npm run db:seed`. Pode ser executado quantas vezes for preciso:
 * cada registro e criado por `upsert` com chave estavel (slug ou chave), entao
 * nenhuma execucao duplica dado nem sobrescreve o que o painel ja editou em
 * registros que nao vem do conteudo versionado.
 */
import { PrismaClient } from '@prisma/client'
import { projects } from '../src/content/projects'
import { products, siteSettings, stats } from '../src/content/site'

const prisma = new PrismaClient()

async function main() {
  console.log('[seed] iniciando')

  // -------------------------------------------------------------- projetos
  let criados = 0
  let atualizados = 0
  for (const p of projects) {
    const dados = {
      nome: p.nome,
      cliente: p.cliente ?? null,
      segmento: p.segmento,
      categoria: p.categoria,
      natureza: p.natureza,
      status: p.status,
      ano: p.ano,
      destaque: p.destaque,
      ordem: p.ordem,
      resumo: p.resumo,
      descricao: p.descricao ?? null,
      contexto: p.contexto ?? null,
      participacao: p.participacao ?? null,
      problema: p.problema ?? null,
      solucao: p.solucao ?? null,
      decisao: p.decisao ?? null,
      resultado: p.resultado ?? null,
      funcionalidades: p.funcionalidades,
      tecnologias: p.tecnologias,
      url: p.url ?? null,
      demoUrl: p.demoUrl ?? null,
      repoUrl: p.repoUrl ?? null,
      capa: p.capa,
      capaAlt: p.capaAlt,
      layout: p.layout,
      corDestaque: p.corDestaque ?? null,
      seoTitle: p.seoTitle ?? null,
      seoDescription: p.seoDescription ?? null,
      ogImage: p.ogImage ?? null,
      publicadoEm: p.publicadoEm ? new Date(p.publicadoEm) : null,
    }

    const existente = await prisma.project.findUnique({ where: { slug: p.slug } })
    if (existente) {
      await prisma.project.update({ where: { slug: p.slug }, data: dados })
      atualizados += 1
    } else {
      await prisma.project.create({ data: { slug: p.slug, ...dados } })
      criados += 1
    }

    if (p.galeria.length > 0) {
      const projeto = await prisma.project.findUniqueOrThrow({ where: { slug: p.slug } })
      await prisma.projectMedia.deleteMany({ where: { projectId: projeto.id } })
      await prisma.projectMedia.createMany({
        data: p.galeria.map((m, i) => ({
          projectId: projeto.id,
          url: m.url,
          alt: m.alt,
          caption: m.caption ?? null,
          kind: m.kind,
          largura: m.width ?? null,
          altura: m.height ?? null,
          ordem: i,
        })),
      })
    }
  }
  console.log(`[seed] projetos: ${criados} criados, ${atualizados} atualizados`)

  // -------------------------------------------------------------- produtos
  for (const produto of products) {
    await prisma.product.upsert({
      where: { slug: produto.slug },
      create: {
        slug: produto.slug,
        nome: produto.nome,
        tagline: produto.tagline,
        descricao: produto.descricao,
        problema: produto.problema,
        publico: produto.publico,
        estagio: produto.estagio,
        url: produto.url ?? null,
        capa: produto.capa ?? null,
        capaAlt: produto.capaAlt ?? null,
        tecnologias: produto.tecnologias,
        ordem: produto.ordem,
        publicado: produto.publicado,
      },
      update: {
        nome: produto.nome,
        tagline: produto.tagline,
        descricao: produto.descricao,
        problema: produto.problema,
        publico: produto.publico,
        estagio: produto.estagio,
        url: produto.url ?? null,
        capa: produto.capa ?? null,
        capaAlt: produto.capaAlt ?? null,
        tecnologias: produto.tecnologias,
        ordem: produto.ordem,
      },
    })
  }
  console.log(`[seed] produtos: ${products.length} sincronizados`)

  // ----------------------------------------------------------- indicadores
  for (const stat of stats) {
    await prisma.statItem.upsert({
      where: { chave: stat.chave },
      create: {
        chave: stat.chave,
        prefixo: stat.prefixo || null,
        valor: stat.valor,
        sufixo: stat.sufixo || null,
        titulo: stat.titulo,
        descricao: stat.descricao,
        ordem: stat.ordem,
        visivel: stat.visivel,
      },
      update: {},
    })
  }
  console.log(`[seed] indicadores: ${stats.length} sincronizados`)

  // ---------------------------------------------------------- configuracao
  const entradas = Object.entries(siteSettings).filter(
    ([, valor]) => typeof valor === 'string' && valor.length > 0,
  ) as [string, string][]
  for (const [chave, valor] of entradas) {
    await prisma.siteSetting.upsert({
      where: { chave },
      create: { chave, valor },
      update: {},
    })
  }
  console.log(`[seed] configuracao: ${entradas.length} chaves`)

  console.log('[seed] concluido')
}

main()
  .catch((erro) => {
    console.error('[seed] falhou:', erro)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
