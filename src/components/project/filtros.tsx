'use client'

import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { ProjectCard } from './project-card'
import { EmptyState } from '@/components/ui/empty-state'
import { PROJECT_NATURE, type Project } from '@/lib/types'
import { cn } from '@/lib/utils'

type Eixo = 'categoria' | 'segmento' | 'natureza' | 'tecnologia'

const rotulos: Record<Eixo, string> = {
  categoria: 'Categoria',
  segmento: 'Segmento',
  natureza: 'Natureza',
  tecnologia: 'Tecnologia',
}

function valoresDoEixo(projetos: Project[], eixo: Eixo): string[] {
  const conjunto = new Set<string>()
  for (const p of projetos) {
    if (eixo === 'tecnologia') {
      p.tecnologias.forEach((t) => conjunto.add(t))
    } else {
      conjunto.add(p[eixo])
    }
  }
  return [...conjunto].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

/** Filtros dinamicos do portfolio. Tudo roda no cliente sobre a lista publicada. */
export function ProjetosFiltrados({ projetos }: { projetos: Project[] }) {
  const [filtros, setFiltros] = useState<Partial<Record<Eixo, string>>>({})
  const [painelAberto, setPainelAberto] = useState(false)

  const eixos = useMemo(
    () =>
      (['categoria', 'segmento', 'natureza', 'tecnologia'] as Eixo[]).map((eixo) => ({
        eixo,
        valores: valoresDoEixo(projetos, eixo),
      })),
    [projetos],
  )

  const filtrados = useMemo(() => {
    return projetos.filter((p) => {
      for (const [eixo, valor] of Object.entries(filtros) as [Eixo, string][]) {
        if (!valor) continue
        if (eixo === 'tecnologia') {
          if (!p.tecnologias.includes(valor)) return false
        } else if (p[eixo] !== valor) {
          return false
        }
      }
      return true
    })
  }, [projetos, filtros])

  const ativos = Object.entries(filtros).filter(([, v]) => Boolean(v)) as [Eixo, string][]

  function alternar(eixo: Eixo, valor: string) {
    setFiltros((atual) => ({ ...atual, [eixo]: atual[eixo] === valor ? undefined : valor }))
  }

  return (
    <>
      <div className="border-b border-border-subtle">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="t-label text-ink-faint" aria-live="polite">
            {filtrados.length} {filtrados.length === 1 ? 'projeto' : 'projetos'}
          </p>
          <div className="flex items-center gap-3">
            {ativos.length > 0 ? (
              <button
                type="button"
                onClick={() => setFiltros({})}
                className="t-label inline-flex items-center gap-2 text-ink-muted hover:text-ink"
              >
                <X size={14} aria-hidden="true" />
                Limpar
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setPainelAberto((a) => !a)}
              aria-expanded={painelAberto}
              aria-controls="painel-filtros"
              className="t-label inline-flex items-center gap-2 border border-border px-4 py-2 text-ink hover:border-border-strong"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              Filtros
              {ativos.length > 0 ? (
                <span className="ml-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] text-ink-on-brand">
                  {ativos.length}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <div id="painel-filtros" hidden={!painelAberto} className="border-t border-border-subtle bg-surface">
          <div className="shell grid gap-8 py-8 md:grid-cols-2 lg:grid-cols-4">
            {eixos.map(({ eixo, valores }) => (
              <fieldset key={eixo}>
                <legend className="t-label text-ink-faint mb-4">{rotulos[eixo]}</legend>
                <div className="flex flex-wrap gap-2">
                  {valores.map((valor) => {
                    const ativo = filtros[eixo] === valor
                    const texto =
                      eixo === 'natureza'
                        ? PROJECT_NATURE[valor as keyof typeof PROJECT_NATURE] ?? valor
                        : valor
                    return (
                      <button
                        key={valor}
                        type="button"
                        aria-pressed={ativo}
                        onClick={() => alternar(eixo, valor)}
                        className={cn(
                          't-body-sm border px-3 py-1.5 transition-colors duration-200',
                          ativo
                            ? 'border-brand-border bg-brand-subtle text-brand-ink'
                            : 'border-border-subtle text-ink-muted hover:border-border-strong hover:text-ink',
                        )}
                      >
                        {texto}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
      </div>

      <div className="shell py-20">
        {filtrados.length === 0 ? (
          <EmptyState
            titulo="Nenhum projeto com essa combinação"
            texto="Tente remover um dos filtros. Todos os projetos continuam acessíveis na lista completa."
          />
        ) : (
          <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
            {filtrados.map((projeto, i) => (
              <ProjectCard key={projeto.slug} projeto={projeto} prioridade={i < 2} nivel={2} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
