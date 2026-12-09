import type { Metadata } from 'next'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { Reveal } from '@/components/site/reveal'
import { CtaBanner } from '@/components/site/cta-banner'
import { getProducts } from '@/lib/content'
import { PRODUCT_STAGE } from '@/lib/types'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = metadataDePagina({
  titulo: 'LFF Labs',
  descricao:
    'Produtos autorais e ferramentas construídas pela LFF Industries: Donna, Escopo, OpDate e Controle de Gastos.',
  caminho: '/labs',
})

export default async function LabsPage() {
  const produtos = await getProducts()

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
        <div className="shell relative py-24 md:py-32">
          <p className="t-label text-brand-ink mb-8">LFF Labs</p>
          <h1 className="t-display-lg max-w-[20ch]">Produtos que nasceram de um problema próprio.</h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">
            Toda ferramenta aqui foi construída porque a LFF precisava dela. O estágio de cada uma
            está declarado: nada aparece como pronto antes de estar.
          </p>
        </div>
      </section>

      <section className="border-b border-border-subtle">
        <div className="shell py-20">
          {produtos.length === 0 ? (
            <EmptyState
              titulo="Nenhum produto publicado ainda"
              texto="Os produtos do LFF Labs aparecem aqui assim que forem publicados pelo painel."
              acao={<Button href="/projetos">Ver projetos</Button>}
            />
          ) : (
            <div className="flex flex-col gap-20">
              {produtos.map((produto, i) => (
                <Reveal key={produto.slug}>
                  <article
                    id={produto.slug}
                    className="grid items-center gap-12 scroll-mt-28 lg:grid-cols-2 lg:gap-16"
                  >
                    {produto.capa ? (
                      <div
                        className={
                          i % 2 === 1
                            ? 'order-1 overflow-hidden border border-border-subtle lg:order-2'
                            : 'overflow-hidden border border-border-subtle'
                        }
                      >
                        <Image
                          src={produto.capa}
                          alt={produto.capaAlt ?? produto.nome}
                          width={1200}
                          height={750}
                          sizes="(max-width: 1024px) 100vw, 620px"
                          loading={i === 0 ? undefined : 'lazy'}
                          priority={i === 0}
                          className="w-full object-cover object-top"
                        />
                      </div>
                    ) : null}

                    <div className={i % 2 === 1 ? 'order-2 lg:order-1' : ''}>
                      <Badge tone="neutral" dot>
                        {PRODUCT_STAGE[produto.estagio]}
                      </Badge>
                      <h2 className="t-display-sm mt-5">{produto.nome}</h2>
                      <p className="t-lead text-ink-muted mt-4">{produto.tagline}</p>

                      <dl className="mt-8 flex flex-col gap-5 border-t border-border-subtle pt-8">
                        <div>
                          <dt className="t-label text-brand-ink mb-2">O que resolve</dt>
                          <dd className="t-body text-ink-muted max-w-prose-lff">{produto.problema}</dd>
                        </div>
                        <div>
                          <dt className="t-label text-brand-ink mb-2">Como funciona</dt>
                          <dd className="t-body text-ink-muted max-w-prose-lff">{produto.descricao}</dd>
                        </div>
                        <div>
                          <dt className="t-label text-brand-ink mb-2">Para quem</dt>
                          <dd className="t-body text-ink-muted">{produto.publico}</dd>
                        </div>
                      </dl>

                      {produto.tecnologias.length > 0 ? (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {produto.tecnologias.map((tec) => (
                            <span
                              key={tec}
                              className="t-micro border border-border-subtle px-3 py-1 font-mono text-ink-faint"
                            >
                              {tec}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      {produto.url ? (
                        <div className="mt-8">
                          <Button
                            href={produto.url}
                            variant="secondary"
                            icon={<ExternalLink size={16} aria-hidden="true" />}
                            data-track="product_view"
                            data-track-produto={produto.slug}
                          >
                            Abrir {produto.nome}
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        titulo="Tem um produto para tirar do papel?"
        texto="A LFF constrói produto próprio. Isso significa que já passou pelas decisões que você vai precisar tomar."
        botao="Apresentar a ideia"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'LFF Labs', caminho: '/labs' },
            ]),
          ),
        }}
      />
    </>
  )
}
