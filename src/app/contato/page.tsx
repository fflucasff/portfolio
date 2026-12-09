import type { Metadata } from 'next'
import { Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react'
import { ContatoForm } from '@/components/forms/contato'
import { Button } from '@/components/ui/button'
import { getSettings } from '@/lib/content'
import { whatsappUrl } from '@/content/site'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = metadataDePagina({
  titulo: 'Contato',
  descricao:
    'Fale com a LFF Industries por WhatsApp, e-mail ou formulario. Resposta em ate um dia util, direto com quem toca o projeto.',
  caminho: '/contato',
})

export default async function ContatoPage() {
  const settings = await getSettings()
  const whats = whatsappUrl(settings.whatsappTexto)

  return (
    <>
      <section className="border-b border-border-subtle">
        <div className="shell grid gap-16 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20 md:py-28">
          <div>
            <p className="t-label text-brand-ink mb-8">Contato</p>
            <h1 className="t-display-md max-w-[16ch]">
              Conte o problema. Em um dia util voce sabe o caminho.
            </h1>
            <p className="t-lead text-ink-muted mt-6 max-w-prose-lff">
              Quem responde e quem vai tocar o projeto. Nenhum intermediario, nenhum formulario que
              some.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <Button
                href={whats}
                variant="primary"
                size="lg"
                icon={<MessageCircle size={18} aria-hidden="true" />}
                data-track="whatsapp_click"
                data-track-local="pagina-contato"
              >
                Falar no WhatsApp
              </Button>
              <Button
                href={`mailto:${settings.email}`}
                variant="secondary"
                size="lg"
                icon={<Mail size={18} aria-hidden="true" />}
                data-track="contact_click"
                data-track-local="pagina-contato"
              >
                {settings.email}
              </Button>
            </div>

            <dl className="mt-12 flex flex-col gap-5 border-t border-border-subtle pt-10">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden="true" />
                <div>
                  <dt className="t-label text-ink-faint">Base</dt>
                  <dd className="t-body-sm text-ink">
                    {settings.cidade}, {settings.estado} &middot; atendimento remoto em todo o Brasil
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Github size={18} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden="true" />
                <div>
                  <dt className="t-label text-ink-faint">Codigo aberto</dt>
                  <dd className="t-body-sm">
                    <a href={settings.github} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-brand-ink">
                      {settings.github.replace('https://', '')}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Linkedin size={18} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden="true" />
                <div>
                  <dt className="t-label text-ink-faint">LinkedIn</dt>
                  <dd className="t-body-sm">
                    <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-brand-ink">
                      {settings.linkedin.replace('https://', '')}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="border border-border-subtle bg-surface p-6 md:p-10">
            <h2 className="t-h2 mb-2">Ou escreva aqui</h2>
            <p className="t-body-sm text-ink-muted mb-8">
              Para um escopo mais completo, use o{' '}
              <a href="/iniciar-projeto" className="underline hover:text-ink">
                briefing em cinco etapas
              </a>
              .
            </p>
            <ContatoForm whatsappHref={whats} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Contato', caminho: '/contato' },
            ]),
          ),
        }}
      />
    </>
  )
}
