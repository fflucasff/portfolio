/** Importa apenas dados iniciais ausentes. Use --check para consultar sem gravar. */
import { Prisma, PrismaClient } from '@prisma/client'
import { projects } from '../src/content/projects'
import { products, siteSettings, stats } from '../src/content/site'

const prisma = new PrismaClient()

async function main() {
  const [projetos, galerias, produtos, indicadores, configuracoes, administradores, midias, leads] =
    await prisma.$transaction([
      prisma.project.count(),
      prisma.projectMedia.count(),
      prisma.product.count(),
      prisma.statItem.count(),
      prisma.siteSetting.count(),
      prisma.adminUser.count(),
      prisma.mediaAsset.count(),
      prisma.lead.count(),
    ])
  console.log('[seed] registros existentes:', {
    projetos, galerias, produtos, indicadores, configuracoes, administradores, midias, leads,
  })
  if (process.argv.includes('--check')) return

  await prisma.$transaction(importarConteudo, { timeout: 60_000 })
  console.log('[seed] importação confirmada')
}

async function importarConteudo(db: Prisma.TransactionClient) {

  // -------------------------------------------------------------- projetos
  let criados = 0
  let preservados = 0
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

    const existente = await db.project.findUnique({
      where: { slug: p.slug },
      select: { id: true },
    })
    if (existente) {
      preservados += 1
      continue
    }

    await db.project.create({
      data: {
        slug: p.slug,
        ...dados,
        midias: {
          create: p.galeria.map((m, i) => ({
            url: m.url,
            alt: m.alt,
            caption: m.caption ?? null,
            kind: m.kind,
            largura: m.width ?? null,
            altura: m.height ?? null,
            ordem: i,
          })),
        },
      },
    })
    criados += 1
  }
  console.log(`[seed] projetos: ${criados} novos, ${preservados} preservados`)

  // -------------------------------------------------------------- produtos
  for (const produto of products) {
    await db.product.upsert({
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
      update: {},
    })
  }
  console.log(`[seed] produtos: ${products.length} verificados`)

  // ----------------------------------------------------------- indicadores
  for (const stat of stats) {
    await db.statItem.upsert({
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
  console.log(`[seed] indicadores: ${stats.length} verificados`)

  // ---------------------------------------------------------- configuracao
  const entradas = Object.entries(siteSettings).filter(
    ([, valor]) => typeof valor === 'string' && valor.length > 0,
  ) as [string, string][]
  for (const [chave, valor] of entradas) {
    await db.siteSetting.upsert({
      where: { chave },
      create: { chave, valor },
      update: {},
    })
  }
  console.log(`[seed] configuracao: ${entradas.length} chaves`)

}

main()
  .catch((erro) => {
    console.error('[seed] falhou:', erro instanceof Prisma.PrismaClientKnownRequestError ? erro.code : erro?.name ?? 'erro desconhecido')
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
