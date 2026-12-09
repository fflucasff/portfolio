'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { ZodError } from 'zod'
import {
  assertSameOrigin,
  createSession,
  destroySession,
  limparSessoesVencidas,
  registrarAuditoria,
  SESSION_COOKIE,
  sessionCookieOptions,
  verifyPassword,
} from '@/lib/auth'
import { CACHE_TAGS } from '@/lib/content'
import { prisma, requireDb } from '@/lib/db'
import { clientIp, rateLimit, resetRateLimit } from '@/lib/rate-limit'
import { removerUpload, salvarUpload, ErroDeUpload } from '@/lib/uploads'
import {
  erroDeCampo,
  leadNotaSchema,
  leadStatusSchema,
  loginSchema,
  produtoSchema,
  projetoSchema,
  settingsSchema,
  statSchema,
} from '@/lib/validation'
import { exigirAdmin } from './sessao'

export type EstadoForm = {
  ok: boolean
  erro?: string
  campos?: Record<string, string>
  mensagem?: string
}

const SEM_ESTADO: EstadoForm = { ok: false }

function texto(valor: FormDataEntryValue | null): string {
  return typeof valor === 'string' ? valor : ''
}

function marcado(valor: FormDataEntryValue | null): boolean {
  return valor === 'on' || valor === 'true' || valor === '1'
}

/** Limpa o cache publico depois de qualquer escrita de conteudo. */
function revalidarPublico(tags: string[], caminhos: string[] = []) {
  for (const tag of tags) revalidateTag(tag)
  for (const caminho of caminhos) revalidatePath(caminho)
  revalidatePath('/sitemap.xml')
}

// ------------------------------------------------------------------ acesso

export async function entrar(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const cabecalhos = await headers()
  const ip = clientIp(cabecalhos)

  // Dois baldes: um por IP, outro por conta, para que uma conta alvo nao
  // possa ser bloqueada por um atacante em outro endereco.
  const email = texto(form.get('email')).trim().toLowerCase()
  const porIp = rateLimit(`login:ip:${ip}`, 10, 15 * 60_000)
  const porConta = rateLimit(`login:conta:${email}`, 5, 15 * 60_000)
  if (!porIp.permitido || !porConta.permitido) {
    return { ok: false, erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' }
  }

  let dados
  try {
    dados = loginSchema.parse({ email, senha: texto(form.get('senha')) })
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Confira os campos.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  const usuario = await db.adminUser.findUnique({ where: { email: dados.email } })

  // A mesma resposta para e-mail inexistente, conta inativa e senha errada.
  const confere = usuario?.ativo ? await verifyPassword(dados.senha, usuario.senhaHash) : false
  if (!usuario || !confere) {
    await registrarAuditoria({
      acao: 'login_negado',
      entidade: 'admin_user',
      entidadeId: usuario?.id ?? null,
      detalhe: dados.email,
      ip,
    })
    return { ok: false, erro: 'E-mail ou senha incorretos.' }
  }

  await limparSessoesVencidas()
  const { token, expiraEm } = await createSession(usuario.id, {
    ip,
    userAgent: cabecalhos.get('user-agent') ?? undefined,
  })

  const jar = await cookies()
  jar.set(SESSION_COOKIE, token, sessionCookieOptions(expiraEm))

  await db.adminUser.update({ where: { id: usuario.id }, data: { ultimoLogin: new Date() } })
  await registrarAuditoria({ userId: usuario.id, acao: 'login', entidade: 'admin_user', entidadeId: usuario.id, ip })

  resetRateLimit(`login:ip:${ip}`)
  resetRateLimit(`login:conta:${email}`)

  redirect('/admin')
}

export async function sair(): Promise<void> {
  const jar = await cookies()
  const token = jar.get(SESSION_COOKIE)?.value
  if (token) await destroySession(token)
  jar.delete(SESSION_COOKIE)
  redirect('/admin/login')
}

// ---------------------------------------------------------------- projetos

function lerProjeto(form: FormData) {
  return projetoSchema.parse({
    slug: texto(form.get('slug')),
    nome: texto(form.get('nome')),
    cliente: texto(form.get('cliente')),
    segmento: texto(form.get('segmento')),
    categoria: texto(form.get('categoria')),
    natureza: texto(form.get('natureza')),
    status: texto(form.get('status')),
    ano: texto(form.get('ano')),
    destaque: marcado(form.get('destaque')),
    ordem: texto(form.get('ordem')) || '100',
    resumo: texto(form.get('resumo')),
    descricao: texto(form.get('descricao')),
    contexto: texto(form.get('contexto')),
    participacao: texto(form.get('participacao')),
    problema: texto(form.get('problema')),
    solucao: texto(form.get('solucao')),
    decisao: texto(form.get('decisao')),
    resultado: texto(form.get('resultado')),
    funcionalidades: texto(form.get('funcionalidades')),
    tecnologias: texto(form.get('tecnologias')),
    url: texto(form.get('url')),
    demoUrl: texto(form.get('demoUrl')),
    repoUrl: texto(form.get('repoUrl')),
    capa: texto(form.get('capa')),
    capaAlt: texto(form.get('capaAlt')),
    layout: texto(form.get('layout')),
    corDestaque: texto(form.get('corDestaque')),
    seoTitle: texto(form.get('seoTitle')),
    seoDescription: texto(form.get('seoDescription')),
    ogImage: texto(form.get('ogImage')),
  })
}

export async function salvarProjeto(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  let dados
  try {
    dados = lerProjeto(form)
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Confira os campos destacados.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  const slugOriginal = texto(form.get('slugOriginal'))

  const registro = {
    nome: dados.nome,
    cliente: dados.cliente || null,
    segmento: dados.segmento,
    categoria: dados.categoria,
    natureza: dados.natureza,
    status: dados.status,
    ano: dados.ano,
    destaque: dados.destaque,
    ordem: dados.ordem,
    resumo: dados.resumo,
    descricao: dados.descricao || null,
    contexto: dados.contexto || null,
    participacao: dados.participacao || null,
    problema: dados.problema || null,
    solucao: dados.solucao || null,
    decisao: dados.decisao || null,
    resultado: dados.resultado || null,
    funcionalidades: dados.funcionalidades,
    tecnologias: dados.tecnologias,
    url: dados.url || null,
    demoUrl: dados.demoUrl || null,
    repoUrl: dados.repoUrl || null,
    capa: dados.capa,
    capaAlt: dados.capaAlt,
    layout: dados.layout,
    corDestaque: dados.corDestaque || null,
    seoTitle: dados.seoTitle || null,
    seoDescription: dados.seoDescription || null,
    ogImage: dados.ogImage || null,
  }

  try {
    if (slugOriginal) {
      const anterior = await db.project.findUnique({ where: { slug: slugOriginal } })
      if (!anterior) return { ok: false, erro: 'Projeto nao encontrado.' }
      await db.project.update({
        where: { slug: slugOriginal },
        data: {
          ...registro,
          slug: dados.slug,
          publicadoEm:
            dados.status === 'publicado' && !anterior.publicadoEm ? new Date() : anterior.publicadoEm,
        },
      })
      await registrarAuditoria({
        userId: user.id,
        acao: 'projeto_atualizado',
        entidade: 'project',
        entidadeId: dados.slug,
      })
    } else {
      await db.project.create({
        data: {
          ...registro,
          slug: dados.slug,
          publicadoEm: dados.status === 'publicado' ? new Date() : null,
        },
      })
      await registrarAuditoria({
        userId: user.id,
        acao: 'projeto_criado',
        entidade: 'project',
        entidadeId: dados.slug,
      })
    }
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : ''
    if (mensagem.includes('Unique constraint')) {
      return { ok: false, erro: 'Ja existe um projeto com este slug.', campos: { slug: 'Slug em uso.' } }
    }
    console.error('[admin] salvarProjeto', erro)
    return { ok: false, erro: 'Nao foi possivel salvar.' }
  }

  revalidarPublico([CACHE_TAGS.projects], ['/', '/projetos', `/projetos/${dados.slug}`])
  if (slugOriginal && slugOriginal !== dados.slug) revalidatePath(`/projetos/${slugOriginal}`)
  redirect('/admin/projetos?salvo=1')
}

export async function mudarStatusProjeto(slug: string, status: 'rascunho' | 'publicado' | 'arquivado') {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  const atual = await db.project.findUnique({ where: { slug } })
  if (!atual) return
  await db.project.update({
    where: { slug },
    data: {
      status,
      publicadoEm: status === 'publicado' && !atual.publicadoEm ? new Date() : atual.publicadoEm,
    },
  })
  await registrarAuditoria({
    userId: user.id,
    acao: `projeto_${status}`,
    entidade: 'project',
    entidadeId: slug,
  })
  revalidarPublico([CACHE_TAGS.projects], ['/', '/projetos', `/projetos/${slug}`])
  revalidatePath('/admin/projetos')
}

export async function duplicarProjeto(slug: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  const original = await db.project.findUnique({ where: { slug }, include: { midias: true } })
  if (!original) return

  let novoSlug = `${original.slug}-copia`
  let n = 2
  while (await db.project.findUnique({ where: { slug: novoSlug } })) {
    novoSlug = `${original.slug}-copia-${n}`
    n += 1
  }

  const {
    id: _id,
    slug: _slug,
    criadoEm: _c,
    atualizadoEm: _a,
    midias,
    funcionalidades,
    tecnologias,
    ...resto
  } = original

  const criado = await db.project.create({
    data: {
      ...resto,
      // Campos JSON nao aceitam `null` direto: o Prisma espera a ausencia.
      ...(funcionalidades === null ? {} : { funcionalidades }),
      ...(tecnologias === null ? {} : { tecnologias }),
      slug: novoSlug,
      nome: `${original.nome} (copia)`,
      status: 'rascunho',
      destaque: false,
      publicadoEm: null,
      midias: {
        create: midias.map((m) => ({
          url: m.url,
          alt: m.alt,
          caption: m.caption,
          kind: m.kind,
          largura: m.largura,
          altura: m.altura,
          ordem: m.ordem,
        })),
      },
    },
  })

  await registrarAuditoria({
    userId: user.id,
    acao: 'projeto_duplicado',
    entidade: 'project',
    entidadeId: criado.slug,
  })
  revalidatePath('/admin/projetos')
  redirect(`/admin/projetos/${criado.slug}`)
}

export async function excluirProjeto(slug: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  await db.project.delete({ where: { slug } }).catch(() => undefined)
  await registrarAuditoria({
    userId: user.id,
    acao: 'projeto_excluido',
    entidade: 'project',
    entidadeId: slug,
  })
  revalidarPublico([CACHE_TAGS.projects], ['/', '/projetos', `/projetos/${slug}`])
  redirect('/admin/projetos?excluido=1')
}

export async function reordenarDestaque(slug: string, direcao: 'cima' | 'baixo') {
  await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  const atual = await db.project.findUnique({ where: { slug } })
  if (!atual) return
  const delta = direcao === 'cima' ? -1 : 1
  await db.project.update({
    where: { slug },
    data: { ordem: Math.max(0, Math.min(999, atual.ordem + delta)) },
  })
  revalidarPublico([CACHE_TAGS.projects], ['/', '/projetos'])
  revalidatePath('/admin/projetos')
}

// ---------------------------------------------------------------- produtos

export async function salvarProduto(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  let dados
  try {
    dados = produtoSchema.parse({
      slug: texto(form.get('slug')),
      nome: texto(form.get('nome')),
      tagline: texto(form.get('tagline')),
      descricao: texto(form.get('descricao')),
      problema: texto(form.get('problema')),
      publico: texto(form.get('publico')),
      estagio: texto(form.get('estagio')),
      url: texto(form.get('url')),
      capa: texto(form.get('capa')),
      capaAlt: texto(form.get('capaAlt')),
      tecnologias: texto(form.get('tecnologias')),
      ordem: texto(form.get('ordem')) || '100',
      publicado: marcado(form.get('publicado')),
    })
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Confira os campos destacados.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  const slugOriginal = texto(form.get('slugOriginal'))
  const registro = {
    nome: dados.nome,
    tagline: dados.tagline,
    descricao: dados.descricao,
    problema: dados.problema,
    publico: dados.publico,
    estagio: dados.estagio,
    url: dados.url || null,
    capa: dados.capa || null,
    capaAlt: dados.capaAlt || null,
    tecnologias: dados.tecnologias,
    ordem: dados.ordem,
    publicado: dados.publicado,
  }

  try {
    if (slugOriginal) {
      await db.product.update({ where: { slug: slugOriginal }, data: { ...registro, slug: dados.slug } })
    } else {
      await db.product.create({ data: { ...registro, slug: dados.slug } })
    }
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : ''
    if (mensagem.includes('Unique constraint')) {
      return { ok: false, erro: 'Ja existe um produto com este slug.', campos: { slug: 'Slug em uso.' } }
    }
    console.error('[admin] salvarProduto', erro)
    return { ok: false, erro: 'Nao foi possivel salvar.' }
  }

  await registrarAuditoria({
    userId: user.id,
    acao: slugOriginal ? 'produto_atualizado' : 'produto_criado',
    entidade: 'product',
    entidadeId: dados.slug,
  })
  revalidarPublico([CACHE_TAGS.products], ['/', '/labs'])
  redirect('/admin/produtos?salvo=1')
}

export async function excluirProduto(slug: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()
  await db.product.delete({ where: { slug } }).catch(() => undefined)
  await registrarAuditoria({
    userId: user.id,
    acao: 'produto_excluido',
    entidade: 'product',
    entidadeId: slug,
  })
  revalidarPublico([CACHE_TAGS.products], ['/', '/labs'])
  redirect('/admin/produtos?excluido=1')
}

// ------------------------------------------------------------- indicadores

export async function salvarIndicador(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  let dados
  try {
    dados = statSchema.parse({
      chave: texto(form.get('chave')),
      prefixo: texto(form.get('prefixo')),
      valor: texto(form.get('valor')),
      sufixo: texto(form.get('sufixo')),
      titulo: texto(form.get('titulo')),
      descricao: texto(form.get('descricao')),
      ordem: texto(form.get('ordem')) || '100',
      visivel: marcado(form.get('visivel')),
    })
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Confira os campos destacados.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  await db.statItem.upsert({
    where: { chave: dados.chave },
    create: {
      chave: dados.chave,
      prefixo: dados.prefixo || null,
      valor: dados.valor,
      sufixo: dados.sufixo || null,
      titulo: dados.titulo,
      descricao: dados.descricao,
      ordem: dados.ordem,
      visivel: dados.visivel,
    },
    update: {
      prefixo: dados.prefixo || null,
      valor: dados.valor,
      sufixo: dados.sufixo || null,
      titulo: dados.titulo,
      descricao: dados.descricao,
      ordem: dados.ordem,
      visivel: dados.visivel,
    },
  })

  await registrarAuditoria({
    userId: user.id,
    acao: 'indicador_salvo',
    entidade: 'stat_item',
    entidadeId: dados.chave,
  })
  revalidarPublico([CACHE_TAGS.stats], ['/', '/sobre'])
  revalidatePath('/admin/indicadores')
  return { ok: true, mensagem: 'Indicador salvo.' }
}

export async function excluirIndicador(chave: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()
  await db.statItem.delete({ where: { chave } }).catch(() => undefined)
  await registrarAuditoria({
    userId: user.id,
    acao: 'indicador_excluido',
    entidade: 'stat_item',
    entidadeId: chave,
  })
  revalidarPublico([CACHE_TAGS.stats], ['/', '/sobre'])
  revalidatePath('/admin/indicadores')
}

// ------------------------------------------------------------ institucional

export async function salvarConfiguracoes(
  _estado: EstadoForm = SEM_ESTADO,
  form: FormData,
): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  let dados
  try {
    dados = settingsSchema.parse(Object.fromEntries(form.entries()))
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Confira os campos destacados.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  for (const [chave, valor] of Object.entries(dados)) {
    if (typeof valor !== 'string') continue
    await db.siteSetting.upsert({
      where: { chave },
      create: { chave, valor },
      update: { valor },
    })
  }

  await registrarAuditoria({ userId: user.id, acao: 'configuracoes_salvas', entidade: 'site_setting' })
  revalidarPublico([CACHE_TAGS.settings], ['/', '/contato', '/links', '/sobre', '/privacidade'])
  return { ok: true, mensagem: 'Configuracoes salvas e publicadas.' }
}

// ------------------------------------------------------------------- leads

export async function mudarStatusLead(id: string, status: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const valor = leadStatusSchema.safeParse(status)
  if (!valor.success) return

  const db = requireDb()
  await db.lead.update({ where: { id }, data: { status: valor.data } })
  await registrarAuditoria({
    userId: user.id,
    acao: 'lead_status',
    entidade: 'lead',
    entidadeId: id,
    detalhe: valor.data,
  })
  revalidatePath('/admin/leads')
  revalidatePath(`/admin/leads/${id}`)
}

export async function adicionarNota(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  const leadId = texto(form.get('leadId'))
  let dados
  try {
    dados = leadNotaSchema.parse({ texto: texto(form.get('texto')) })
  } catch (erro) {
    if (erro instanceof ZodError) {
      return { ok: false, erro: 'Escreva a observacao.', campos: erroDeCampo(erro) }
    }
    return { ok: false, erro: 'Requisicao invalida.' }
  }

  const db = requireDb()
  await db.leadNote.create({ data: { leadId, autorId: user.id, texto: dados.texto } })
  await registrarAuditoria({ userId: user.id, acao: 'lead_nota', entidade: 'lead', entidadeId: leadId })
  revalidatePath(`/admin/leads/${leadId}`)
  return { ok: true, mensagem: 'Observacao registrada.' }
}

// ------------------------------------------------------------------- midia

export async function enviarMidia(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  const user = await exigirAdmin()
  await assertSameOrigin()

  const arquivos = form.getAll('arquivos').filter((a): a is File => a instanceof File && a.size > 0)
  if (arquivos.length === 0) return { ok: false, erro: 'Escolha ao menos um arquivo.' }
  if (arquivos.length > 20) return { ok: false, erro: 'Envie no maximo 20 arquivos por vez.' }

  const pasta = texto(form.get('pasta'))
  const alt = texto(form.get('alt'))
  const db = requireDb()
  let enviados = 0

  for (const arquivo of arquivos) {
    try {
      const salvo = await salvarUpload(arquivo, pasta)
      await db.mediaAsset.create({
        data: {
          url: salvo.url,
          nomeArquivo: salvo.nomeArquivo,
          mime: salvo.mime,
          tamanho: salvo.tamanho,
          largura: salvo.largura ?? null,
          altura: salvo.altura ?? null,
          alt: alt || null,
          pasta: pasta || null,
        },
      })
      enviados += 1
    } catch (erro) {
      if (erro instanceof ErroDeUpload) {
        return { ok: false, erro: `${arquivo.name}: ${erro.message}` }
      }
      console.error('[admin] enviarMidia', erro)
      return { ok: false, erro: 'Falha ao gravar o arquivo.' }
    }
  }

  await registrarAuditoria({
    userId: user.id,
    acao: 'midia_enviada',
    entidade: 'media_asset',
    detalhe: String(enviados),
  })
  revalidatePath('/admin/midia')
  return { ok: true, mensagem: `${enviados} ${enviados === 1 ? 'arquivo enviado' : 'arquivos enviados'}.` }
}

export async function atualizarMidia(_estado: EstadoForm = SEM_ESTADO, form: FormData): Promise<EstadoForm> {
  await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  const id = texto(form.get('id'))
  await db.mediaAsset.update({
    where: { id },
    data: {
      alt: texto(form.get('alt')).slice(0, 300) || null,
      legenda: texto(form.get('legenda')).slice(0, 300) || null,
    },
  })
  revalidatePath('/admin/midia')
  return { ok: true, mensagem: 'Midia atualizada.' }
}

export async function excluirMidia(id: string) {
  const user = await exigirAdmin()
  await assertSameOrigin()
  const db = requireDb()

  const asset = await db.mediaAsset.findUnique({ where: { id } })
  if (!asset) return

  // Nao remove midia referenciada por projeto ou produto.
  const [projetos, produtos, usoGaleria] = await Promise.all([
    db.project.count({ where: { OR: [{ capa: asset.url }, { ogImage: asset.url }] } }),
    db.product.count({ where: { capa: asset.url } }),
    db.projectMedia.count({ where: { url: asset.url } }),
  ])
  if (projetos + produtos + usoGaleria > 0) {
    revalidatePath('/admin/midia')
    return
  }

  await db.mediaAsset.delete({ where: { id } })
  await removerUpload(asset.url)
  await registrarAuditoria({
    userId: user.id,
    acao: 'midia_excluida',
    entidade: 'media_asset',
    entidadeId: id,
  })
  revalidatePath('/admin/midia')
}

// ------------------------------------------------------------- exportacao

export async function exportarLeadsCsv(): Promise<string> {
  await exigirAdmin()
  if (!prisma) return ''

  const leads = await prisma.lead.findMany({ orderBy: { criadoEm: 'desc' } })
  const colunas = [
    'criadoEm', 'status', 'nome', 'email', 'whatsapp', 'preferencia', 'empresa',
    'segmento', 'siteAtual', 'servico', 'orcamento', 'prazo', 'urgencia',
    'utmSource', 'utmMedium', 'utmCampaign', 'origemUrl', 'descricao',
  ]

  const escapar = (valor: unknown): string => {
    const s = valor === null || valor === undefined ? '' : String(valor)
    // Prefixo de apostrofo evita que o Excel interprete o valor como formula.
    const seguro = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
    return `"${seguro.replace(/"/g, '""')}"`
  }

  const linhas = [colunas.join(',')]
  for (const lead of leads) {
    linhas.push(
      colunas
        .map((coluna) => {
          const valor = (lead as unknown as Record<string, unknown>)[coluna]
          return escapar(valor instanceof Date ? valor.toISOString() : valor)
        })
        .join(','),
    )
  }
  return linhas.join('\r\n')
}
