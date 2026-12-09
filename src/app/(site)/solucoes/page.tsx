import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/site/reveal'
import { CtaBanner } from '@/components/site/cta-banner'
import { getServices } from '@/lib/content'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const metadata: Metadata = metadataDePagina({
  titulo: 'Soluções',
  descricao:
    'Websites, software personalizado, plataformas SaaS, automação, inteligência artificial, tracking, integrações e infraestrutura. Oito frentes da LFF Industries.',
  caminho: '/solucoes',
})

export default function SolucoesPage() {
  const servicos = getServices()

  return (
    <>
      <section className="border-b border-border-subtle">
        <div className="shell py-24 md:py-32">
          <p className="t-label text-brand-ink mb-8">Soluções</p>
          <h1 className="t-display-lg max-w-[20ch]">
            Tecnologia construída para o problema, não para o catalogo.
          </h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">
            A LFF Industries trabalha em oito frentes. A maioria dos projetos combina duas ou três
            delas, e o recorte certo aparece na primeira conversa.
          </p>
        </div>
      </section>

      <section className="border-b border-border-subtle">
        <div className="shell">
          <ul className="flex flex-col">
            {servicos.map((servico, i) => (
              <Reveal
                key={servico.slug}
                delay={Math.min(i, 4) * 0.04}
                as="li"
                className="border-b border-border-subtle last:border-b-0"
              >
                  <Link
                    href={`/solucoes/${servico.slug}`}
                    data-track="service_view"
                    data-track-servico={servico.slug}
                    className="group grid items-start gap-6 py-10 md:grid-cols-[auto_1fr_auto] md:gap-10"
                  >
                    <span className="font-mono text-[13px] tracking-[0.1em] text-ink-faint">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h2 className="t-h2 transition-colors group-hover:text-brand-ink">
                        {servico.nome}
                      </h2>
                      <p className="t-body text-ink-muted mt-3 max-w-prose-lff">{servico.resumo}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {servico.tecnologias.slice(0, 5).map((tec) => (
                          <span
                            key={tec}
                            className="t-micro border border-border-subtle px-3 py-1 font-mono text-ink-faint"
                          >
                            {tec}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={24}
                      aria-hidden="true"
                      className="hidden text-ink-faint transition-all duration-300 ease-lff group-hover:translate-x-1 group-hover:text-brand-ink md:block"
                    />
                  </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-surface">
        <div className="shell py-20">
          <SectionHeading
            label="Como combinar"
            titulo="Não sabe qual frente resolve o seu caso?"
            texto="Descreva o problema no briefing. A LFF devolve o recorte, dizendo inclusive o que não vale a pena fazer agora."
          />
        </div>
      </section>

      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Soluções', caminho: '/solucoes' },
            ]),
          ),
        }}
      />
    </>
  )
}
