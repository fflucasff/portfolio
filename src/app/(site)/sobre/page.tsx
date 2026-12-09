import type { Metadata } from 'next'
import { StatBloco } from '@/components/ui/stat'
import { SectionHeading } from '@/components/ui/section-heading'
import { FundadorBloco } from '@/components/home/fundador'
import { Metodologia } from '@/components/home/metodologia'
import { CtaBanner } from '@/components/site/cta-banner'
import { Reveal } from '@/components/site/reveal'
import { getSettings, getStats } from '@/lib/content'
import { breadcrumbSchema, jsonLd, metadataDePagina } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = metadataDePagina({
  titulo: 'Sobre',
  descricao:
    'A LFF Industries é uma empresa de engenharia de software, automação e inteligência aplicada, fundada em Santa Rita do Sapucaí, no Sul de Minas.',
  caminho: '/sobre',
})

const principios = [
  {
    titulo: 'Escopo antes de código',
    texto:
      'O que será feito, o prazo e o investimento ficam por escrito antes da primeira linha. O que fica de fora é listado com a mesma clareza.',
  },
  {
    titulo: 'Prova no lugar de adjetivo',
    texto:
      'Todo projeto no portfólio pode ser aberto e conferido. Nenhum número aparece sem dizer de onde veio.',
  },
  {
    titulo: 'A resposta pode ser não',
    texto:
      'Quando o problema se resolve com um ajuste, a LFF diz isso, mesmo que a venda maior fosse um projeto novo.',
  },
  {
    titulo: 'Medição faz parte da entrega',
    texto:
      'Um projeto não é entregue sem saber de onde vem cada contato. Isso vem da origem do fundador em tracking e performance.',
  },
]

export default async function SobrePage() {
  const [settings, stats] = await Promise.all([getSettings(), getStats()])

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
        <div className="shell relative py-24 md:py-32">
          <p className="t-label text-brand-ink mb-8">Sobre</p>
          <h1 className="t-display-lg max-w-[20ch]">
            Uma empresa de engenharia, não uma agência de sites.
          </h1>
          <p className="t-lead text-ink-muted mt-8 max-w-prose-lff">{settings.descricao}</p>
          <p className="t-label text-ink-faint mt-10">
            {settings.cidade}, {settings.estado} &middot; Desde {settings.fundadaEm}
          </p>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-surface">
        <div className="shell py-20 md:py-24">
          <p className="t-label text-ink-faint mb-12">Experiência acumulada</p>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {stats.map((stat, i) => (
              <StatBloco key={stat.chave} stat={stat} indice={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border-subtle">
        <div className="shell py-24">
          <SectionHeading
            label="Principios"
            titulo="Quatro regras que valem em todo projeto."
            texto="Elas existem para que a conversa comece honesta e termine previsível."
          />
          <div className="mt-16 grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-2">
            {principios.map((principio, i) => (
              <Reveal key={principio.titulo} delay={i * 0.06}>
                <div className="h-full bg-surface-base p-8 lg:p-10">
                  <span className="t-label text-brand-ink">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="t-h3 mt-4">{principio.titulo}</h3>
                  <p className="t-body text-ink-muted mt-3 max-w-prose-lff">{principio.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FundadorBloco comAcao={false} />
      <Metodologia />
      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { nome: 'Inicio', caminho: '/' },
              { nome: 'Sobre', caminho: '/sobre' },
            ]),
          ),
        }}
      />
    </>
  )
}
