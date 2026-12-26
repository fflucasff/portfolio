import Image from 'next/image'
import type { Project } from '@/lib/types'
import { cn } from '@/lib/utils'

/**
 * Sistema de apresentacao de projeto.
 *
 * A identidade Black & Acid Green e da LFF Industries e nao entra na imagem do
 * trabalho apresentado: a captura mantem as cores originais do projeto. A
 * moldura e o fundo sao neutros, e a proporção é sempre preservada.
 */

function Moldura({ titulo, url }: { titulo: string; url?: string }) {
  const host = (() => {
    if (!url) return titulo.toLowerCase().replace(/\s+/g, '')
    try {
      return new URL(url).host
    } catch {
      return titulo.toLowerCase().replace(/\s+/g, '')
    }
  })()

  return (
    <div className="flex items-center gap-2 border-b border-border-subtle bg-surface-raised px-4 py-3">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-carbon-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-carbon-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-carbon-600" />
      </span>
      <span className="ml-3 flex-1 truncate rounded-xs bg-surface-sunken px-3 py-1 font-mono text-[11px] text-ink-faint">
        {host}
      </span>
    </div>
  )
}

type Props = {
  projeto: Project
  prioridade?: boolean
  className?: string
  /** Em listagem o fundo fica mais discreto do que na pagina do caso. */
  contexto?: 'listagem' | 'destaque' | 'caso'
}

const proporcao = 'aspect-[8/5]'

export function ProjectShowcase({ projeto, prioridade = false, className, contexto = 'listagem' }: Props) {
  const fundo = projeto.corDestaque ?? 'var(--surface-raised)'
  const tamanhos =
    contexto !== 'listagem'
      ? '(max-width: 1280px) 100vw, 1240px'
      : '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px'

  const imagem = (extra?: string) => (
    <Image
      src={projeto.capa}
      alt={projeto.capaAlt}
      width={1200}
      height={750}
      sizes={tamanhos}
      priority={prioridade}
      loading={prioridade ? undefined : 'lazy'}
      className={cn('h-full w-full object-cover object-top', extra ?? '')}
    />
  )

  switch (projeto.layout) {
    case 'browser-window':
      return (
        <div
          className={cn('overflow-hidden rounded-lg border border-border-subtle', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <Moldura titulo={projeto.nome} url={projeto.url} />
          <div className={cn('overflow-hidden', proporcao)}>{imagem()}</div>
        </div>
      )

    case 'desktop-mobile':
      return (
        <div
          className={cn('relative overflow-hidden rounded-lg border border-border-subtle p-6 md:p-10', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <div className={cn('overflow-hidden rounded-md border border-black/20 shadow-lg', proporcao)}>
            {imagem()}
          </div>
          {/* Recorte da mesma captura, em moldura estreita: nenhuma interface inventada. */}
          <div
            className="absolute bottom-4 right-4 hidden w-[23%] overflow-hidden rounded-lg border-2 border-black/40 shadow-lg sm:block"
            aria-hidden="true"
          >
            <div className="aspect-[9/19] overflow-hidden">
              <Image
                src={projeto.capa}
                alt=""
                width={1200}
                height={750}
                sizes="200px"
                loading="lazy"
                className="h-full w-full scale-[2.6] object-cover object-left-top"
              />
            </div>
          </div>
        </div>
      )

    case 'full-width':
      return (
        <div className={cn('overflow-hidden rounded-lg border border-border-subtle', className ?? '')}>
          <div className={cn('overflow-hidden', proporcao)}>{imagem()}</div>
        </div>
      )

    case 'floating-interfaces':
      return (
        <div
          className={cn('relative overflow-hidden rounded-lg border border-border-subtle p-8 md:p-14', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <div
            className="absolute inset-x-10 top-10 hidden h-full rounded-md border border-white/10 bg-white/[0.03] md:block"
            aria-hidden="true"
          />
          <div className={cn('relative overflow-hidden rounded-md border border-black/20 shadow-lg', proporcao)}>
            {imagem()}
          </div>
        </div>
      )

    case 'dashboard-showcase':
      return (
        <div
          className={cn('overflow-hidden rounded-lg border border-border-subtle', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <Moldura titulo={projeto.nome} url={projeto.url} />
          <div className="p-4 md:p-8">
            <div className={cn('overflow-hidden rounded-sm border border-black/20 shadow-md', proporcao)}>
              {imagem()}
            </div>
          </div>
        </div>
      )

    case 'editorial-gallery':
      return (
        <div
          className={cn('overflow-hidden rounded-lg border border-border-subtle', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <div className={cn('overflow-hidden', proporcao)}>{imagem()}</div>
        </div>
      )

    case 'desktop-showcase':
    default:
      return (
        <div
          className={cn('overflow-hidden rounded-lg border border-border-subtle p-6 md:p-10', className ?? '')}
          style={{ backgroundColor: fundo }}
        >
          <div className={cn('overflow-hidden rounded-md border border-black/20 shadow-lg', proporcao)}>
            {imagem()}
          </div>
        </div>
      )
  }
}
