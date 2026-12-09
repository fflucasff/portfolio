import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/section-heading'
import { ProjectCard } from '@/components/project/project-card'
import { Reveal } from '@/components/site/reveal'
import { getFeaturedProjects } from '@/lib/content'

/**
 * Projetos selecionados, em ritmo editorial: um projeto grande, depois um par,
 * e assim por diante. Nenhuma grade de cards iguais.
 */
export async function ProjetosSelecionados() {
  const projetos = await getFeaturedProjects(6)
  if (projetos.length === 0) return null

  const [primeiro, ...resto] = projetos
  const pares: typeof resto[] = []
  for (let i = 0; i < resto.length; i += 2) {
    pares.push(resto.slice(i, i + 2))
  }

  return (
    <section className="border-b border-border-subtle" aria-labelledby="projetos-titulo">
      <div className="shell py-24 md:py-32">
        <SectionHeading
          label="Trabalho"
          titulo={<span id="projetos-titulo">Não e mockup. Está no ar.</span>}
          texto="Abra qualquer projeto e veja funcionando, no celular ou no computador. Prova que dá para conferir vale mais do que promessa."
          acao={
            <Button href="/projetos" variant="ghost" iconAfter={<ArrowUpRight size={16} aria-hidden="true" />}>
              Ver todos
            </Button>
          }
        />

        <div className="mt-16 flex flex-col gap-20">
          {primeiro ? (
            <Reveal>
              <ProjectCard projeto={primeiro} prioridade destaque />
            </Reveal>
          ) : null}

          {pares.map((par, i) => (
            <div key={i} className="grid gap-12 md:grid-cols-2 md:gap-10">
              {par.map((projeto, j) => (
                <Reveal key={projeto.slug} delay={j * 0.08}>
                  <ProjectCard projeto={projeto} />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
