import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import {
  Boxes,
  BrainCircuit,
  Globe,
  Layers,
  Network,
  Radar,
  Server,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/site/reveal'
import { getServices } from '@/lib/content'
import { cn } from '@/lib/utils'

const icones: Record<string, LucideIcon> = {
  Globe,
  Boxes,
  Layers,
  Workflow,
  BrainCircuit,
  Radar,
  Network,
  Server,
}

/** Bento de solucoes: dois blocos largos e seis normais, sem repeticao de card. */
export function Solucoes() {
  const servicos = getServices()

  return (
    <section className="border-b border-border-subtle bg-surface" aria-labelledby="solucoes-titulo">
      <div className="shell py-24 md:py-32">
        <SectionHeading
          label="Solucoes"
          titulo={<span id="solucoes-titulo">Oito frentes. A maioria dos projetos combina duas ou três.</span>}
          texto="Cada frente tem página própria, com o problema que resolve, o que é entregue e como o trabalho anda."
        />

        <div className="mt-16 grid gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico, i) => {
            const Icone = icones[servico.icone] ?? Globe
            const largo = i === 0 || i === 5
            return (
              <Reveal key={servico.slug} delay={Math.min(i, 5) * 0.05} className={cn(largo ? 'lg:col-span-2' : '')}>
                <Link
                  href={`/solucoes/${servico.slug}`}
                  data-track="service_view"
                  data-track-servico={servico.slug}
                  className={cn(
                    'group relative flex h-full flex-col justify-between gap-10 bg-surface-base p-8 transition-colors duration-300 ease-lff',
                    'hover:bg-surface-raised lg:p-10',
                  )}
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-border text-ink-muted transition-colors duration-300 group-hover:border-brand-border group-hover:text-brand-ink">
                      <Icone size={20} aria-hidden="true" />
                    </span>
                    <h3 className="t-h3 mt-6">{servico.nome}</h3>
                    <p className="t-body-sm text-ink-muted mt-3 max-w-prose-lff">{servico.resumo}</p>
                  </div>
                  <span className="t-label inline-flex items-center gap-2 text-ink-faint transition-colors group-hover:text-brand-ink">
                    Ver solução
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
