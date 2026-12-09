import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/site/reveal'
import { metodologia } from '@/content/site'

/** Processo de trabalho. Lista sticky: o titulo fica enquanto as etapas correm. */
export function Metodologia() {
  return (
    <section className="border-b border-border-subtle" aria-labelledby="metodo-titulo">
      <div className="shell py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              label="Como o projeto anda"
              titulo={<span id="metodo-titulo">Cinco etapas, e nenhuma surpresa no meio.</span>}
              texto="Você sabe onde o projeto está em qualquer momento, porque cada etapa termina em algo que da para ver."
            />
          </div>

          <ol className="flex flex-col">
            {metodologia.map((etapa, i) => (
              <Reveal
                key={etapa.chave}
                delay={i * 0.05}
                as="li"
                className="grid grid-cols-[auto_1fr] gap-6 border-t border-border-subtle py-8 first:border-t-0 first:pt-0"
              >
                  <span className="font-mono text-[13px] font-medium tracking-[0.1em] text-brand-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="t-h3">{etapa.titulo}</h3>
                    <p className="t-body text-ink-muted mt-3 max-w-prose-lff">{etapa.texto}</p>
                  </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
