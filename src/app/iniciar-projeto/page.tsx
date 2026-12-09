import type { Metadata } from 'next'
import { BriefingForm } from '@/components/forms/briefing'
import { getSettings } from '@/lib/content'
import { whatsappUrl } from '@/content/site'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const metadata: Metadata = metadataDePagina({
  titulo: 'Iniciar um projeto',
  descricao:
    'Conte o seu desafio em cinco etapas. A LFF Industries responde em ate um dia util com o recorte do projeto e uma proposta personalizada.',
  caminho: '/iniciar-projeto',
})

const garantias = [
  'Resposta em ate um dia util.',
  'Escopo, prazo e investimento por escrito antes de comecar.',
  'Se o que voce precisa nao for o que pediu, isso e dito na primeira conversa.',
]

export default async function IniciarProjetoPage() {
  const settings = await getSettings()

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
        <div className="shell relative py-20 md:py-28">
          <p className="t-label text-brand-ink mb-8">Briefing</p>
          <h1 className="t-display-lg max-w-[18ch]">Conte o seu desafio.</h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">
            Cinco etapas curtas. Quanto mais especifico o problema, mais util e a resposta que
            volta.
          </p>
          <ul className="mt-10 flex flex-col gap-3">
            {garantias.map((item) => (
              <li key={item} className="t-body-sm text-ink-muted flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="briefing" className="scroll-mt-24 border-b border-border-subtle">
        <div className="shell max-w-shell-narrow py-16 md:py-20">
          <BriefingForm whatsappHref={whatsappUrl(settings.whatsappTexto)} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Iniciar um projeto', caminho: '/iniciar-projeto' },
            ]),
          ),
        }}
      />
    </>
  )
}
