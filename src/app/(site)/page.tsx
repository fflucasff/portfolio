import { Tecnologias } from '@/components/home/tecnologias'
import { Hero } from '@/components/home/hero'
import { Autoridade } from '@/components/home/autoridade'
import { ProjetosSelecionados } from '@/components/home/projetos-selecionados'
import { Solucoes } from '@/components/home/solucoes'
import { Diferencial } from '@/components/home/diferencial'
import { LabsHome } from '@/components/home/labs'
import { Metodologia } from '@/components/home/metodologia'
import { FundadorBloco } from '@/components/home/fundador'
import { Faq } from '@/components/home/faq'
import { CtaBanner } from '@/components/site/cta-banner'
import { faqSchema, jsonLd } from '@/lib/seo'
import { getFaq } from '@/lib/content'

export const revalidate = 300

export default function Home() {
  return (
    <>
      <Hero />
      <Tecnologias />
      <Autoridade />
      <ProjetosSelecionados />
      <Solucoes />
      <Diferencial />
      <LabsHome />
      <Metodologia />
      <FundadorBloco />
      <Faq />
      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(getFaq())) }}
      />
    </>
  )
}
