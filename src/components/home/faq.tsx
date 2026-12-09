import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/ui/section-heading'
import { getFaq } from '@/lib/content'

export function Faq({ titulo = 'O que todo mundo pergunta antes de fechar' }: { titulo?: string }) {
  const itens = getFaq()

  return (
    <section className="border-b border-border-subtle" aria-labelledby="faq-titulo">
      <div className="shell py-24 md:py-32">
        <SectionHeading label="Duvidas" titulo={<span id="faq-titulo">{titulo}</span>} />

        <div className="mt-14 border-t border-border-subtle">
          {itens.map((item) => (
            <details key={item.pergunta} className="group border-b border-border-subtle">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="t-h4 text-ink">{item.pergunta}</span>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-ink-faint transition-transform duration-300 ease-lff group-open:rotate-45"
                />
              </summary>
              <p className="t-body text-ink-muted max-w-prose-lff pb-8">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
