import type { Metadata } from 'next'
import { getSettings } from '@/lib/content'
import { metadataDePagina } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = metadataDePagina({
  titulo: 'Politica de privacidade',
  descricao:
    'Como a LFF Industries coleta, usa e protege os dados enviados pelo site, e como exercer os direitos previstos na LGPD.',
  caminho: '/privacidade',
})

export default async function PrivacidadePage() {
  const settings = await getSettings()
  const atualizacao = '9 de dezembro de 2026'

  const secoes: { titulo: string; paragrafos: string[]; lista?: string[] }[] = [
    {
      titulo: 'Quem trata os seus dados',
      paragrafos: [
        `A ${settings.empresaNome}, sediada em ${settings.cidade}, ${settings.estado}, e a responsavel pelo tratamento dos dados coletados neste site. O contato para qualquer assunto de privacidade e ${settings.email}.`,
      ],
    },
    {
      titulo: 'Quais dados sao coletados',
      paragrafos: [
        'O site coleta apenas o que voce envia de forma ativa e o minimo necessario para entender como as pessoas chegam ate aqui.',
      ],
      lista: [
        'Dados que voce preenche no briefing ou no formulario de contato: nome, e-mail, WhatsApp, empresa, segmento, site atual, descricao do projeto, objetivos, funcionalidades, faixa de investimento, prazo e urgencia.',
        'Origem da visita: endereco da pagina de entrada, site de referencia e parametros de campanha (utm_source, utm_medium, utm_campaign, utm_term e utm_content).',
        'Endereco IP, usado apenas para limitar envios automatizados abusivos.',
        'Dados de navegacao agregados, quando as ferramentas de medicao estiverem ativas.',
      ],
    },
    {
      titulo: 'Por que esses dados sao usados',
      paragrafos: [
        'Os dados do formulario sao usados para responder ao seu contato, montar uma proposta e conduzir a relacao comercial. A base legal e o seu consentimento e, depois do inicio do projeto, a execucao do contrato.',
        'Os dados de origem e navegacao sao usados para entender quais canais trazem contatos e para melhorar o site. A base legal e o legitimo interesse, limitado ao minimo necessario.',
      ],
    },
    {
      titulo: 'Com quem os dados sao compartilhados',
      paragrafos: [
        'Os dados do formulario ficam no banco de dados do proprio site, hospedado em servidor contratado pela LFF Industries. Eles nao sao vendidos nem cedidos para terceiros.',
        'Quando as ferramentas de medicao estiverem ativas, dados agregados de navegacao sao processados pelo Google (Analytics e Tag Manager). Nenhum dado de formulario e enviado para plataformas de anuncio.',
      ],
    },
    {
      titulo: 'Por quanto tempo os dados ficam guardados',
      paragrafos: [
        'Contatos que nao evoluem para projeto sao mantidos por ate 24 meses, para que a conversa possa ser retomada. Dados de clientes seguem o prazo legal aplicavel a documentos fiscais e contratuais. Voce pode pedir a exclusao antes disso.',
      ],
    },
    {
      titulo: 'Cookies e medicao',
      paragrafos: [
        'O site nao usa cookies de publicidade. Os parametros de campanha ficam guardados apenas na sessao do seu navegador, e somem quando voce fecha a aba.',
        'Ferramentas de medicao so sao carregadas quando estiverem configuradas pela LFF Industries. Enquanto nao estiverem, nenhum script de terceiro e executado nesta pagina.',
      ],
    },
    {
      titulo: 'Seus direitos',
      paragrafos: [
        'A Lei Geral de Protecao de Dados garante a voce o direito de confirmar o tratamento, acessar os dados, corrigir dados incompletos ou desatualizados, pedir anonimizacao ou exclusao, revogar o consentimento e solicitar a portabilidade.',
        `Para exercer qualquer um desses direitos, escreva para ${settings.email}. A resposta sai em ate 15 dias.`,
      ],
    },
    {
      titulo: 'Seguranca',
      paragrafos: [
        'O site e servido sob HTTPS. O acesso administrativo exige autenticacao, usa sessoes com cookies HttpOnly e registra as acoes realizadas. Senhas nunca sao armazenadas em texto, e os formularios tem validacao no servidor e limite de envio por endereco.',
      ],
    },
    {
      titulo: 'Mudancas nesta politica',
      paragrafos: [
        `Esta politica pode ser atualizada quando o site mudar. A data da ultima revisao esta sempre no topo desta pagina. Revisao atual: ${atualizacao}.`,
      ],
    },
  ]

  return (
    <section className="border-b border-border-subtle">
      <div className="shell max-w-shell-narrow py-24 md:py-32">
        <p className="t-label text-brand-ink mb-8">Privacidade</p>
        <h1 className="t-display-md">Politica de privacidade</h1>
        <p className="t-caption text-ink-faint mt-4 font-mono">Atualizada em {atualizacao}</p>

        <div className="mt-16 flex flex-col gap-12">
          {secoes.map((secao) => (
            <section key={secao.titulo}>
              <h2 className="t-h2">{secao.titulo}</h2>
              {secao.paragrafos.map((paragrafo) => (
                <p key={paragrafo.slice(0, 40)} className="t-body text-ink-muted mt-4 max-w-prose-lff">
                  {paragrafo}
                </p>
              ))}
              {secao.lista ? (
                <ul className="mt-5 flex flex-col gap-3">
                  {secao.lista.map((item) => (
                    <li key={item.slice(0, 40)} className="t-body-sm text-ink-muted flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
