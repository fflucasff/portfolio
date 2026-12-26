import { Binario } from '@/components/site/binario'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { Simbolo } from '@/components/site/logo'
import { getSettings } from '@/lib/content'
import { whatsappUrl } from '@/content/site'
import { metadataDePagina } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = metadataDePagina({
  titulo: 'Links',
  descricao: 'Central de links da LFF Industries: WhatsApp, e-mail, projetos, soluções e redes.',
  caminho: '/links',
})

export default async function LinksPage() {
  const settings = await getSettings()

  const links = [
    {
      href: whatsappUrl(settings.whatsappTexto),
      rotulo: 'Falar no WhatsApp',
      texto: 'Resposta no mesmo dia útil',
      icone: <MessageCircle size={18} aria-hidden="true" />,
      externo: true,
      track: 'whatsapp_click',
    },
    {
      href: '/iniciar-projeto',
      rotulo: 'Iniciar um projeto',
      texto: 'Briefing em cinco etapas',
      icone: <ArrowUpRight size={18} aria-hidden="true" />,
      externo: false,
    },
    {
      href: '/projetos',
      rotulo: 'Ver projetos',
      texto: 'Portfólio completo, tudo no ar',
      icone: <ArrowUpRight size={18} aria-hidden="true" />,
      externo: false,
    },
    {
      href: '/solucoes',
      rotulo: 'Soluções',
      texto: 'Oito frentes de trabalho',
      icone: <ArrowUpRight size={18} aria-hidden="true" />,
      externo: false,
    },
    {
      href: '/labs',
      rotulo: 'LFF Labs',
      texto: 'Produtos autorais',
      icone: <ArrowUpRight size={18} aria-hidden="true" />,
      externo: false,
    },
    {
      href: `mailto:${settings.email}`,
      rotulo: 'E-mail',
      texto: settings.email,
      icone: <Mail size={18} aria-hidden="true" />,
      externo: true,
      track: 'contact_click',
    },
    {
      href: settings.github,
      rotulo: 'GitHub',
      texto: 'Código público',
      icone: <Github size={18} aria-hidden="true" />,
      externo: true,
    },
    {
      href: settings.linkedin,
      rotulo: 'LinkedIn',
      texto: 'Perfil do fundador',
      icone: <Linkedin size={18} aria-hidden="true" />,
      externo: true,
    },
  ]

  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      <Binario />
      <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
      <div className="shell relative max-w-shell-narrow py-20 md:py-28">
        <div className="flex flex-col items-center text-center">
          <Simbolo size={64} />
          <h1 className="t-h1 mt-6">{settings.empresaNome}</h1>
          <p className="t-label text-brand-ink mt-3">{settings.assinatura}</p>
          <p className="t-body text-ink-muted mt-5 max-w-prose-lff">{settings.slogan}</p>
        </div>

        <ul className="mx-auto mt-14 flex max-w-[520px] flex-col gap-3">
          {links.map((link) => {
            const conteudo = (
              <>
                <span className="flex items-center gap-4">
                  <span className="text-ink-faint transition-colors group-hover:text-brand-ink">
                    {link.icone}
                  </span>
                  <span>
                    <span className="t-h5 block text-ink">{link.rotulo}</span>
                    <span className="t-caption block text-ink-faint">{link.texto}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                />
              </>
            )
            const classe =
              'group flex items-center justify-between gap-4 border border-border-subtle bg-surface px-5 py-4 transition-colors duration-200 hover:border-border-strong hover:bg-surface-raised'

            return (
              <li key={link.rotulo}>
                {link.externo ? (
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className={classe}
                    data-track={link.track}
                    data-track-local="pagina-links"
                  >
                    {conteudo}
                  </a>
                ) : (
                  <Link href={link.href} className={classe}>
                    {conteudo}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
