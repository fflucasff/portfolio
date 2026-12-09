import type { Metadata } from 'next'
import { getSettings } from '@/lib/content'
import { metadataDePagina } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = metadataDePagina({
  titulo: 'Política de privacidade',
  descricao:
    'Como a LFF Industries coleta, usa e protege os dados enviados pelo site, e como exercer os direitos previstos na LGPD.',
  caminho: '/privacidade',
})

export default async function PrivacidadePage() {
  const settings = await getSettings()
  const revisao = '9 de dezembro de 2026'

  const secoes: { titulo: string; paragrafos: string[]; lista?: string[] }[] = [
    {
      titulo: 'Quem trata os seus dados',
      paragrafos: [
        `A ${settings.empresaNome}, sediada em ${settings.cidade}, ${settings.estado}, é a responsável pelo tratamento dos dados coletados neste site. O contato para qualquer assunto de privacidade é ${settings.email}.`,
      ],
    },
    {
      titulo: 'Quais dados são coletados',
      paragrafos: [
        'O site coleta apenas o que você envia de forma ativa e o mínimo necessário para entender como as pessoas chegam até aqui.',
      ],
      lista: [
        'Dados que você preenche no briefing ou no formulário de contato: nome, e-mail, WhatsApp, empresa, segmento, site atual, descrição do projeto, objetivos, funcionalidades, faixa de investimento, prazo e urgência.',
        'Origem da visita: endereço da página de entrada, site de referência e parâmetros de campanha (utm_source, utm_medium, utm_campaign, utm_term e utm_content).',
        'Endereço IP, usado apenas para limitar envios automatizados abusivos.',
        'Dados de navegação agregados, quando as ferramentas de medição estiverem ativas.',
      ],
    },
    {
      titulo: 'Por que esses dados são usados',
      paragrafos: [
        'Os dados do formulário são usados para responder ao seu contato, montar uma proposta e conduzir a relação comercial. A base legal é o seu consentimento e, depois do início do projeto, a execução do contrato.',
        'Os dados de origem e navegação são usados para entender quais canais trazem contatos e para melhorar o site. A base legal é o legítimo interesse, limitado ao mínimo necessário.',
      ],
    },
    {
      titulo: 'Com quem os dados são compartilhados',
      paragrafos: [
        'Os dados do formulário ficam no banco de dados do próprio site, hospedado em servidor contratado pela LFF Industries. Eles não são vendidos nem cedidos para terceiros.',
        'Quando as ferramentas de medição estiverem ativas, dados agregados de navegação são processados pelo Google (Analytics e Tag Manager). Nenhum dado de formulário é enviado para plataformas de anúncio.',
      ],
    },
    {
      titulo: 'Por quanto tempo os dados ficam guardados',
      paragrafos: [
        'Contatos que não evoluem para projeto são mantidos por até 24 meses, para que a conversa possa ser retomada. Dados de clientes seguem o prazo legal aplicável a documentos fiscais e contratuais. Você pode pedir a exclusão antes disso.',
      ],
    },
    {
      titulo: 'Cookies e medição',
      paragrafos: [
        'O site não usa cookies de publicidade. Os parâmetros de campanha ficam guardados apenas na sessão do seu navegador, e somem quando você fecha a aba.',
        'Ferramentas de medição só são carregadas quando estiverem configuradas pela LFF Industries. Enquanto não estiverem, nenhum script de terceiro é executado nesta página.',
      ],
    },
    {
      titulo: 'Seus direitos',
      paragrafos: [
        'A Lei Geral de Proteção de Dados garante a você o direito de confirmar o tratamento, acessar os dados, corrigir dados incompletos ou desatualizados, pedir anonimização ou exclusão, revogar o consentimento e solicitar a portabilidade.',
        `Para exercer qualquer um desses direitos, escreva para ${settings.email}. A resposta sai em até 15 dias.`,
      ],
    },
    {
      titulo: 'Seguranca',
      paragrafos: [
        'O site é servido sob HTTPS. O acesso administrativo exige autenticação, usa sessões com cookies HttpOnly e registra as ações realizadas. Senhas nunca são armazenadas em texto, e os formulários têm validação no servidor e limite de envio por endereço.',
      ],
    },
    {
      titulo: 'Mudanças nesta política',
      paragrafos: [
        `Esta política pode ser atualizada quando o site mudar. A data da última revisão está sempre no topo desta página. Revisão atual: ${revisao}.`,
      ],
    },
  ]

  return (
    <section className="border-b border-border-subtle">
      <div className="shell max-w-shell-narrow py-24 md:py-32">
        <p className="t-label text-brand-ink mb-8">Privacidade</p>
        <h1 className="t-display-md">Política de privacidade</h1>
        <p className="t-caption text-ink-faint mt-4 font-mono">Atualizada em {revisao}</p>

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
