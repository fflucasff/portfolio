import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSettings } from '@/lib/content'
import { whatsappUrl } from '@/content/site'

/** Bloco de conversao de fim de pagina. Um unico preenchimento de marca. */
export async function CtaBanner({
  titulo = 'Vamos construir o proximo capitulo da sua empresa?',
  texto = 'Conte o desafio. Em um dia util voce sabe se da, como a LFF resolveria e qual e o caminho ate la.',
  botao = 'Iniciar um projeto',
}: {
  titulo?: string
  texto?: string
  botao?: string
}) {
  const settings = await getSettings()

  return (
    <section className="relative overflow-hidden border-y border-border-subtle bg-surface">
      <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: 'var(--brand)' }}
        aria-hidden="true"
      />
      <div className="shell relative py-24 md:py-32">
        <div className="max-w-[18ch]">
          <p className="t-label text-brand-ink mb-6">Proximo passo</p>
          <h2 className="t-display-md">{titulo}</h2>
        </div>
        <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">{texto}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            href="/iniciar-projeto"
            variant="primary"
            size="lg"
            iconAfter={<ArrowUpRight size={18} aria-hidden="true" />}
          >
            {botao}
          </Button>
          <Button
            href={whatsappUrl(settings.whatsappTexto)}
            variant="secondary"
            size="lg"
            icon={<MessageCircle size={18} aria-hidden="true" />}
            data-track="whatsapp_click"
            data-track-local="cta-final"
          >
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
