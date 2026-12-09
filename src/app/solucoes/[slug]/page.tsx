import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/site/reveal'
import { CtaBanner } from '@/components/site/cta-banner'
import { getService, getServices } from '@/lib/content'
import {
  breadcrumbSchema,
  faqSchema,
  jsonLd,
  metadataDePagina,
  serviceSchema,
} from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const servico = getService(slug)
  if (!servico) return { title: 'Solução não encontrada' }
  return metadataDePagina({
    titulo: servico.nome,
    descricao: servico.resumo,
    caminho: `/solucoes/${servico.slug}`,
  })
}

export default async function SolucaoPage({ params }: Props) {
  const { slug } = await params
  const servico = getService(slug)
  if (!servico) notFound()

  const outros = getServices().filter((s) => s.slug !== servico.slug).slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
        <div className="shell relative py-24 md:py-32">
          <nav aria-label="Trilha" className="t-caption text-ink-faint mb-8 flex flex-wrap gap-2">
            <Link href="/" className="hover:text-ink">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/solucoes" className="hover:text-ink">Soluções</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-muted">{servico.nome}</span>
          </nav>

          <p className="t-label text-brand-ink mb-6">{servico.nome}</p>
          <h1 className="t-display-lg max-w-[20ch]">{servico.titulo}</h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">{servico.intro}</p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button href="/iniciar-projeto" variant="primary" size="lg" iconAfter={<ArrowRight size={18} aria-hidden="true" />}>
              {servico.ctaTexto}
            </Button>
            <Button href="/projetos" variant="secondary" size="lg">
              Ver projetos no ar
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-surface">
        <div className="shell grid gap-16 py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="t-label text-ink-faint mb-8">Quando faz sentido</p>
            <ul className="flex flex-col gap-5">
              {servico.problema.map((item) => (
                <li key={item} className="grid grid-cols-[auto_1fr] gap-4 border-b border-border-subtle pb-5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
                  <span className="t-body text-ink-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-label text-ink-faint mb-8">O que é entregue</p>
            <ul className="flex flex-col gap-4">
              {servico.entregas.map((item) => (
                <li key={item} className="grid grid-cols-[auto_1fr] gap-4">
                  <Check size={18} className="mt-1 shrink-0 text-brand-ink" aria-hidden="true" />
                  <span className="t-body text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border-subtle">
        <div className="shell py-24">
          <SectionHeading label="Como o trabalho anda" titulo="Do primeiro contato a evolução." />
          <ol className="mt-14 grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-5">
            {servico.processo.map((etapa, i) => (
              <Reveal key={etapa.titulo} delay={i * 0.05}>
                <li className="h-full bg-surface-base p-6">
                  <span className="t-label text-brand-ink">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="t-h4 mt-4">{etapa.titulo}</h3>
                  <p className="t-body-sm text-ink-muted mt-2">{etapa.texto}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-16 border-t border-border-subtle pt-10">
            <p className="t-label text-ink-faint mb-5">Tecnologias usuais</p>
            <div className="flex flex-wrap gap-2">
              {servico.tecnologias.map((tec) => (
                <span key={tec} className="t-body-sm border border-border-subtle px-4 py-2 font-mono text-ink-muted">
                  {tec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {servico.perguntas.length > 0 ? (
        <section className="border-b border-border-subtle bg-surface">
          <div className="shell py-24">
            <SectionHeading label="Dúvidas" titulo={`Sobre ${servico.nome.toLowerCase()}`} />
            <div className="mt-12 border-t border-border-subtle">
              {servico.perguntas.map((item) => (
                <details key={item.pergunta} className="group border-b border-border-subtle">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <span className="t-h4">{item.pergunta}</span>
                    <span className="t-h3 text-ink-faint transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="t-body text-ink-muted max-w-prose-lff pb-8">{item.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-b border-border-subtle">
        <div className="shell py-20">
          <p className="t-label text-ink-faint mb-8">Outras soluções</p>
          <div className="grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-3">
            {outros.map((outro) => (
              <a
                key={outro.slug}
                href={`/solucoes/${outro.slug}`}
                className="group bg-surface-base p-8 transition-colors hover:bg-surface-raised"
              >
                <h3 className="t-h4 transition-colors group-hover:text-brand-ink">{outro.nome}</h3>
                <p className="t-body-sm text-ink-muted mt-2">{outro.resumo}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema(servico)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Soluções', caminho: '/solucoes' },
              { nome: servico.nome, caminho: `/solucoes/${servico.slug}` },
            ]),
          ),
        }}
      />
      {servico.perguntas.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(servico.perguntas)) }}
        />
      ) : null}
    </>
  )
}
