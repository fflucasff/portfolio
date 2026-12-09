import Link from 'next/link'
import { getSettings } from '@/lib/content'
import { whatsappUrl } from '@/content/site'
import { Simbolo } from './logo'

const colunas = [
  {
    titulo: 'Solucoes',
    links: [
      { href: '/solucoes/websites-e-landing-pages', rotulo: 'Websites e landing pages' },
      { href: '/solucoes/software-personalizado', rotulo: 'Software personalizado' },
      { href: '/solucoes/automacao-de-processos', rotulo: 'Automação de processos' },
      { href: '/solucoes/tracking-e-dados', rotulo: 'Tracking e dados' },
      { href: '/solucoes', rotulo: 'Todas as soluções' },
    ],
  },
  {
    titulo: 'Empresa',
    links: [
      { href: '/sobre', rotulo: 'Sobre a LFF' },
      { href: '/projetos', rotulo: 'Projetos' },
      { href: '/labs', rotulo: 'LFF Labs' },
      { href: '/contato', rotulo: 'Contato' },
      { href: '/links', rotulo: 'Central de links' },
    ],
  },
]

export async function Footer() {
  const settings = await getSettings()
  const ano = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-surface-base">
      <div className="shell py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Simbolo size={44} />
            <p className="t-h4 mt-6 max-w-[26ch]">{settings.slogan}</p>
            <p className="t-label text-ink-faint mt-4">{settings.assinatura}</p>
          </div>

          {colunas.map((coluna) => (
            <nav key={coluna.titulo} aria-label={coluna.titulo}>
              <p className="t-label text-ink-faint mb-5">{coluna.titulo}</p>
              <ul className="flex flex-col gap-3">
                {coluna.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="t-body-sm text-ink-muted hover:text-ink transition-colors">
                      {link.rotulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="t-label text-ink-faint mb-5">Contato</p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={whatsappUrl(settings.whatsappTexto)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-body-sm text-ink-muted hover:text-ink transition-colors"
                  data-track="whatsapp_click"
                  data-track-local="rodape"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="t-body-sm text-ink-muted hover:text-ink transition-colors break-all"
                  data-track="contact_click"
                  data-track-local="rodape"
                >
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={settings.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-body-sm text-ink-muted hover:text-ink transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={settings.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-body-sm text-ink-muted hover:text-ink transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
            <p className="t-caption text-ink-faint mt-6">
              {settings.cidade}, {settings.estado} &middot; Brasil
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border-subtle pt-8 md:flex-row md:items-center md:justify-between">
          <p className="t-caption text-ink-faint">
            &copy; {ano} {settings.empresaNome}. Desde {settings.fundadaEm}.
          </p>
          <div className="flex gap-6">
            <Link href="/privacidade" className="t-caption text-ink-faint hover:text-ink transition-colors">
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
