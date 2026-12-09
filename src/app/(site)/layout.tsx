import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { getSettings } from '@/lib/content'
import { jsonLd, organizationSchema, websiteSchema } from '@/lib/seo'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()

  return (
    <>
      <a className="pular-link t-label" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema(settings)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema(settings)) }}
      />
    </>
  )
}
