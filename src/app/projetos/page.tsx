import type { Metadata } from 'next'
import { ProjetosFiltrados } from '@/components/project/filtros'
import { CtaBanner } from '@/components/site/cta-banner'
import { getProjects } from '@/lib/content'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = metadataDePagina({
  titulo: 'Projetos',
  descricao:
    'Portfolio da LFF Industries: sites de cliente, produtos autorais e estudos conceituais. Todos no ar, com o caso tecnico de cada um.',
  caminho: '/projetos',
})

export default async function ProjetosPage() {
  const projetos = await getProjects()

  return (
    <>
      <section className="border-b border-border-subtle">
        <div className="shell py-24 md:py-32">
          <p className="t-label text-brand-ink mb-8">Projetos</p>
          <h1 className="t-display-lg max-w-[18ch]">Trabalho que da para abrir e conferir.</h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">
            Projetos de cliente, produtos autorais e estudos conceituais, cada um com a natureza
            declarada. Nenhum estudo aparece como cliente, e nenhum produto proprio aparece como
            trabalho contratado.
          </p>
        </div>
      </section>

      <ProjetosFiltrados projetos={projetos} />

      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Projetos', caminho: '/projetos' },
            ]),
          ),
        }}
      />
    </>
  )
}
