import { Binario } from '@/components/site/binario'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Simbolo } from '@/components/site/logo'
import { siteSettings } from '@/content/site'

/**
 * Primeira dobra.
 *
 * Composicao assimetrica: tipografia de grande escala a esquerda, malha
 * tecnica e simbolo a direita. O único verde sólido da tela é o CTA primário.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle">
      <Binario />
      <div className="absolute inset-0 grid-tecnico opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full opacity-[0.06] blur-[120px]"
        style={{ background: 'var(--brand)' }}
        aria-hidden="true"
      />

      <div className="shell relative grid items-center gap-16 py-24 md:py-32 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-40">
        <div className="animate-rise">
          <p className="t-label text-brand-ink mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-brand-border" aria-hidden="true" />
            {siteSettings.assinatura}
          </p>

          <h1 className="t-display-xl">
            O futuro não acontece.
            <br />
            <span className="text-ink-muted">Nós o</span> construímos.
          </h1>

          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">
            Engenharia de software, automação e inteligência aplicadas aos negócios. A LFF
            Industries constrói a tecnologia que a sua empresa usa para crescer, do site que
            converte ao sistema que sustenta a operação.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button
              href="/iniciar-projeto"
              variant="primary"
              size="lg"
              iconAfter={<ArrowUpRight size={18} aria-hidden="true" />}
            >
              Iniciar um projeto
            </Button>
            <Button href="/solucoes" variant="secondary" size="lg">
              Explorar nossas soluções
            </Button>
          </div>

          <p className="t-caption text-ink-faint mt-8 flex items-center gap-2">
            <ArrowDown size={14} aria-hidden="true" />
            Resposta no mesmo dia útil. Sem compromisso.
          </p>
        </div>

        {/* Geometria propria: a malha, o simbolo e as cotas que a marca usa. */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="relative aspect-square w-full max-w-[460px] border border-border-subtle">
            <span className="absolute left-0 top-0 h-px w-full bg-border" />
            <span className="absolute bottom-0 left-0 h-px w-full bg-border" />
            <span className="absolute left-[18%] top-0 h-full w-px bg-border-subtle" />
            <span className="absolute left-[82%] top-0 h-full w-px bg-border-subtle" />
            <span className="absolute left-0 top-[18%] h-px w-full bg-border-subtle" />
            <span className="absolute left-0 top-[82%] h-px w-full bg-border-subtle" />

            <div className="absolute inset-0 flex items-center justify-center">
              <Simbolo size={190} />
            </div>

            <span className="absolute -left-px top-[18%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 border border-brand-border" />
            <span className="absolute -right-px top-[82%] h-3 w-3 translate-x-1/2 -translate-y-1/2 border border-brand-border" />

            <span className="absolute -bottom-7 left-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              100 x 100
            </span>
            <span className="absolute -top-7 right-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              traço 22 / canal 18
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
