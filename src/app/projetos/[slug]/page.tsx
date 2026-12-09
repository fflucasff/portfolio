import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/site/reveal'
import { CtaBanner } from '@/components/site/cta-banner'
import { ProjectShowcase } from '@/components/project/showcase'
import { ProjectCard } from '@/components/project/project-card'
import { getProject, getProjects, getRelatedProjects } from '@/lib/content'
import { PROJECT_NATURE } from '@/lib/types'
import {
  breadcrumbSchema,
  creativeWorkSchema,
  jsonLd,
  metadataDePagina,
} from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 300

export async function generateStaticParams() {
  const projetos = await getProjects()
  return projetos.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const projeto = await getProject(slug)
  if (!projeto) return { title: 'Projeto não encontrado' }
  return metadataDePagina({
    titulo: projeto.seoTitle ?? `${projeto.nome} | ${projeto.segmento}`,
    descricao: projeto.seoDescription ?? projeto.resumo,
    caminho: `/projetos/${projeto.slug}`,
    imagem: projeto.ogImage ?? projeto.capa,
    tipo: 'article',
    publicadoEm: projeto.publicadoEm,
  })
}

function Bloco({ titulo, texto }: { titulo: string; texto?: string }) {
  if (!texto) return null
  return (
    <div className="grid gap-4 border-t border-border-subtle py-8 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="t-label text-brand-ink pt-1">{titulo}</h2>
      <p className="t-body text-ink-muted max-w-prose-lff">{texto}</p>
    </div>
  )
}

export default async function ProjetoPage({ params }: Props) {
  const { slug } = await params
  const projeto = await getProject(slug)
  if (!projeto) notFound()

  const relacionados = await getRelatedProjects(slug, 2)
  const confidencial = projeto.natureza === 'confidencial'

  return (
    <>
      <article>
        <section className="border-b border-border-subtle">
          <div className="shell py-20 md:py-28">
            <nav aria-label="Trilha" className="t-caption text-ink-faint mb-10 flex flex-wrap gap-2">
              <Link href="/" className="hover:text-ink">Início</Link>
              <span aria-hidden="true">/</span>
              <Link href="/projetos" className="hover:text-ink">Projetos</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink-muted">{projeto.nome}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Badge tone={projeto.natureza === 'comercial' ? 'brand' : 'neutral'}>
                {PROJECT_NATURE[projeto.natureza]}
              </Badge>
              <span className="t-caption font-mono text-ink-faint">
                {projeto.categoria} &middot; {projeto.segmento} &middot; {projeto.ano}
              </span>
            </div>

            <h1 className="t-display-lg mt-6 max-w-[18ch]">{projeto.nome}</h1>
            <p className="t-lead text-ink-muted mt-6 max-w-prose-lff">{projeto.resumo}</p>

            {!confidencial && (projeto.url || projeto.demoUrl || projeto.repoUrl) ? (
              <div className="mt-10 flex flex-wrap gap-4">
                {projeto.url ? (
                  <Button
                    href={projeto.url}
                    variant="primary"
                    icon={<ExternalLink size={16} aria-hidden="true" />}
                    data-track="project_view"
                    data-track-projeto={projeto.slug}
                    data-track-local="abrir-site"
                  >
                    Abrir o projeto
                  </Button>
                ) : null}
                {projeto.demoUrl ? (
                  <Button href={projeto.demoUrl} variant="secondary">
                    Ver demonstração
                  </Button>
                ) : null}
                {projeto.repoUrl ? (
                  <Button href={projeto.repoUrl} variant="ghost" icon={<Code2 size={16} aria-hidden="true" />}>
                    Ver o código
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>

        <section className="border-b border-border-subtle bg-surface">
          <div className="shell py-12 md:py-16">
            <ProjectShowcase projeto={projeto} prioridade contexto="caso" />
          </div>
        </section>

        <section className="border-b border-border-subtle">
          <div className="shell py-20 md:py-24">
            <div className="grid gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
              <div>
                <Bloco titulo="Contexto" texto={projeto.contexto} />
                <Bloco titulo="Participacao" texto={projeto.participacao} />
                <Bloco titulo="Problema" texto={projeto.problema} />
                <Bloco titulo="Solucao" texto={projeto.solucao} />
                <Bloco titulo="Decisão de design" texto={projeto.decisao} />
                <Bloco titulo="Resultado técnico" texto={projeto.resultado} />
                <Bloco titulo="Descricao" texto={projeto.descricao} />
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <div className="border border-border-subtle bg-surface p-6">
                  <p className="t-label text-ink-faint mb-5">Ficha técnica</p>
                  <dl className="flex flex-col gap-4">
                    <div>
                      <dt className="t-caption text-ink-faint">Natureza</dt>
                      <dd className="t-body-sm text-ink">{PROJECT_NATURE[projeto.natureza]}</dd>
                    </div>
                    {projeto.cliente && !confidencial ? (
                      <div>
                        <dt className="t-caption text-ink-faint">Cliente</dt>
                        <dd className="t-body-sm text-ink">{projeto.cliente}</dd>
                      </div>
                    ) : null}
                    <div>
                      <dt className="t-caption text-ink-faint">Segmento</dt>
                      <dd className="t-body-sm text-ink">{projeto.segmento}</dd>
                    </div>
                    <div>
                      <dt className="t-caption text-ink-faint">Ano</dt>
                      <dd className="t-body-sm text-ink font-mono">{projeto.ano}</dd>
                    </div>
                  </dl>

                  {projeto.tecnologias.length > 0 ? (
                    <>
                      <p className="t-label text-ink-faint mb-4 mt-8">Tecnologias</p>
                      <div className="flex flex-wrap gap-2">
                        {projeto.tecnologias.map((tec) => (
                          <span
                            key={tec}
                            className="t-micro border border-border-subtle px-3 py-1 font-mono text-ink-muted"
                          >
                            {tec}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : null}

                  {projeto.funcionalidades.length > 0 ? (
                    <>
                      <p className="t-label text-ink-faint mb-4 mt-8">Funcionalidades</p>
                      <ul className="flex flex-col gap-2">
                        {projeto.funcionalidades.map((item) => (
                          <li key={item} className="t-body-sm text-ink-muted">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {projeto.galeria.length > 0 ? (
          <section className="border-b border-border-subtle bg-surface">
            <div className="shell py-20">
              <p className="t-label text-ink-faint mb-10">Galeria</p>
              <div className="grid gap-8 md:grid-cols-2">
                {projeto.galeria.map((midia) => (
                  <Reveal key={midia.url}>
                    <figure className="overflow-hidden border border-border-subtle">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={midia.url}
                        alt={midia.alt}
                        width={midia.width ?? 1200}
                        height={midia.height ?? 750}
                        loading="lazy"
                        className="w-full object-cover"
                      />
                      {midia.caption ? (
                        <figcaption className="t-caption text-ink-faint border-t border-border-subtle px-4 py-3">
                          {midia.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      {relacionados.length > 0 ? (
        <section className="border-b border-border-subtle">
          <div className="shell py-20 md:py-24">
            <div className="flex items-end justify-between gap-6">
              <p className="t-label text-ink-faint">Projetos relacionados</p>
              <Link
                href="/projetos"
                className="t-label inline-flex items-center gap-2 text-ink-muted hover:text-brand-ink"
              >
                Ver todos
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {relacionados.map((outro) => (
                <ProjectCard key={outro.slug} projeto={outro} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        titulo="Quer um projeto assim para a sua empresa?"
        texto="Conte o problema que precisa resolver. A LFF devolve o recorte, o caminho e o que é preciso decidir antes de começar."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(creativeWorkSchema(projeto)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Projetos', caminho: '/projetos' },
              { nome: projeto.nome, caminho: `/projetos/${projeto.slug}` },
            ]),
          ),
        }}
      />
    </>
  )
}
