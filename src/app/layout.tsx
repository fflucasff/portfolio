import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { Analytics } from '@/components/site/analytics'
import { env } from '@/lib/env'
import { jsonLd, organizationSchema, siteUrl, websiteSchema } from '@/lib/seo'
import { siteSettings } from '@/content/site'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteSettings.seoTitle,
    template: `%s | ${siteSettings.empresaNome}`,
  },
  description: siteSettings.seoDescription,
  applicationName: siteSettings.empresaNome,
  authors: [{ name: siteSettings.empresaNome, url: siteUrl }],
  creator: siteSettings.empresaNome,
  publisher: siteSettings.empresaNome,
  manifest: '/icons/site.webmanifest',
  alternates: { canonical: siteUrl },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: siteSettings.empresaNome,
    title: siteSettings.seoTitle,
    description: siteSettings.seoDescription,
    images: [{ url: '/img/og-default.png', width: 1200, height: 630, alt: siteSettings.empresaNome }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteSettings.seoTitle,
    description: siteSettings.seoDescription,
    images: ['/img/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <head>
        {/* Marca o documento antes da pintura: as entradas por scroll so
            escondem conteudo quando ha JavaScript para revela-lo de volta. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-reveal-ativo','sim')",
          }}
        />
      </head>
      <body>
        <a className="pular-link t-label" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <Analytics gaId={env.gaId} gtmId={env.gtmId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema()) }}
        />
      </body>
    </html>
  )
}
