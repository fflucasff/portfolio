import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/site/reveal'
import { fundador } from '@/content/site'

export function FundadorBloco({ comAcao = true }: { comAcao?: boolean }) {
  return (
    <section className="border-b border-border-subtle bg-surface" aria-labelledby="fundador-titulo">
      <div className="shell py-24 md:py-32">
        <div className="grid items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <figure className="relative">
              <div className="aspect-[4/5] overflow-hidden border border-border-subtle bg-surface-sunken">
                <Image
                  src={fundador.retrato}
                  alt={fundador.retratoAlt}
                  width={960}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 460px"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="t-label text-ink-faint mt-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brand-border" aria-hidden="true" />
                {fundador.cargo}
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <p className="t-label text-brand-ink mb-8">Quem esta por tras</p>
            <h2 id="fundador-titulo" className="t-display-sm">
              {fundador.nome}
            </h2>
            <div className="mt-8 flex flex-col gap-5">
              {fundador.paragrafos.map((texto) => (
                <p key={texto.slice(0, 32)} className="t-body text-ink-muted max-w-prose-lff">
                  {texto}
                </p>
              ))}
            </div>
            {comAcao ? (
              <div className="mt-10">
                <Button href="/sobre">Conhecer a LFF Industries</Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
