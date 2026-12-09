import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { ZodError } from 'zod'
import { hasDatabase } from '@/lib/env'
import { salvarLead } from '@/lib/leads'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { briefingSchema, contatoSchema, erroDeCampo } from '@/lib/validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Recebimento de lead, pelo briefing ou pelo formulario curto de contato.
 *
 * A resposta de sucesso so e enviada depois que o registro existe no banco.
 * Sem banco configurado, a rota recusa com 503 e a interface oferece WhatsApp.
 */
export async function POST(request: Request) {
  const cabecalhos = await headers()
  const ip = clientIp(cabecalhos)

  const limite = rateLimit(`lead:${ip}`, 5, 10 * 60_000)
  if (!limite.permitido) {
    return NextResponse.json(
      {
        ok: false,
        erro: 'Muitas tentativas seguidas. Tente de novo em alguns minutos ou chame no WhatsApp.',
      },
      { status: 429, headers: { 'Retry-After': String(limite.esperarSegundos) } },
    )
  }

  let corpo: unknown
  try {
    corpo = await request.json()
  } catch {
    return NextResponse.json({ ok: false, erro: 'Requisicao invalida.' }, { status: 400 })
  }

  const origem = (corpo as { origemFormulario?: string } | null)?.origemFormulario
  const schema = origem === 'contato' ? contatoSchema : briefingSchema

  let dados
  try {
    dados = schema.parse(corpo)
  } catch (erro) {
    if (erro instanceof ZodError) {
      return NextResponse.json(
        { ok: false, erro: 'Confira os campos destacados.', campos: erroDeCampo(erro) },
        { status: 422 },
      )
    }
    return NextResponse.json({ ok: false, erro: 'Requisicao invalida.' }, { status: 400 })
  }

  // Campo oculto preenchido indica envio automatizado. Responde 200 sem gravar,
  // para nao informar ao robo que a armadilha foi detectada.
  if (dados.website && dados.website.length > 0) {
    return NextResponse.json({ ok: true, id: null })
  }

  if (!hasDatabase) {
    return NextResponse.json(
      {
        ok: false,
        erro:
          'O envio pelo site esta temporariamente indisponivel. Chame no WhatsApp que a conversa comeca na hora.',
        indisponivel: true,
      },
      { status: 503 },
    )
  }

  try {
    const entrada =
      origem === 'contato'
        ? {
            ...briefingSchema.parse({
              servico: 'outro',
              descricao: (dados as { descricao: string }).descricao,
              nome: dados.nome,
              email: dados.email,
              whatsapp: dados.whatsapp,
              preferencia: 'whatsapp' as const,
              privacidade: true as const,
              empresa: (dados as { empresa?: string }).empresa ?? '',
              origemUrl: dados.origemUrl,
              referrer: dados.referrer,
              utmSource: dados.utmSource,
              utmMedium: dados.utmMedium,
              utmCampaign: dados.utmCampaign,
              utmTerm: dados.utmTerm,
              utmContent: dados.utmContent,
            }),
          }
        : (dados as never)

    const lead = await salvarLead(entrada)
    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 })
  } catch (erro) {
    console.error('[leads] falha ao gravar', erro)
    return NextResponse.json(
      {
        ok: false,
        erro: 'Nao foi possivel registrar agora. Chame no WhatsApp que a conversa comeca na hora.',
      },
      { status: 500 },
    )
  }
}
