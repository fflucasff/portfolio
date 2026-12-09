import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/site/reveal'
import { getProducts } from '@/lib/content'
import { PRODUCT_STAGE } from '@/lib/types'

export async function LabsHome() {
  const produtos = await getProducts()
  if (produtos.length === 0) return null

  return (
    <section className="border-b border-border-subtle bg-surface" aria-labelledby="labs-titulo">
      <div className="shell py-24 md:py-32">
        <SectionHeading
          label="LFF Labs"
          titulo={<span id="labs-titulo">Produtos que a LFF constrói para si mesma.</span>}
          texto="Ferramentas que nasceram de um problema próprio e viraram produto. São a prova de que a empresa constrói tecnologia, e não apenas atende pedido."
          acao={
            <Button href="/labs" variant="ghost" iconAfter={<ArrowUpRight size={16} aria-hidden="true" />}>
              Conhecer o Labs
            </Button>
          }
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {produtos.slice(0, 4).map((produto, i) => (
            <Reveal key={produto.slug} delay={i * 0.06}>
              <article className="group flex h-full flex-col border border-border-subtle bg-surface-base">
                {produto.capa ? (
                  <div className="aspect-[8/5] overflow-hidden border-b border-border-subtle">
                    <Image
                      src={produto.capa}
                      alt={produto.capaAlt ?? produto.nome}
                      width={1200}
                      height={750}
                      sizes="(max-width: 768px) 100vw, 320px"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-lff group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <Badge tone="neutral" dot>
                    {PRODUCT_STAGE[produto.estagio]}
                  </Badge>
                  <h3 className="t-h4 mt-4">{produto.nome}</h3>
                  <p className="t-body-sm text-ink-muted mt-2 flex-1">{produto.tagline}</p>
                  <Link
                    href={`/labs#${produto.slug}`}
                    className="t-label mt-6 inline-flex items-center gap-2 text-ink-faint transition-colors hover:text-brand-ink"
                    data-track="product_view"
                    data-track-produto={produto.slug}
                  >
                    Detalhes
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
