import { StatBloco } from '@/components/ui/stat'
import { getStats } from '@/lib/content'

/** Faixa de autoridade, logo apos a primeira dobra. */
export async function Autoridade() {
  const stats = await getStats()
  if (stats.length === 0) return null

  return (
    <section
      className="border-b border-border-subtle bg-surface"
      aria-label="A LFF Industries em numeros"
    >
      <div className="shell py-20 md:py-24">
        <p className="t-label text-ink-faint mb-12">Experiencia acumulada</p>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, i) => (
            <StatBloco key={stat.chave} stat={stat} indice={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
