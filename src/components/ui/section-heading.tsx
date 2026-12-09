import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Cabecalho de secao: rotulo tecnico, titulo e uma linha de apoio. */
export function SectionHeading({
  label,
  titulo,
  texto,
  acao,
  alinhamento = 'left',
  className,
  as: Tag = 'h2',
}: {
  label?: string
  titulo: ReactNode
  texto?: ReactNode
  acao?: ReactNode
  alinhamento?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        alinhamento === 'center' ? 'md:flex-col md:items-center text-center' : '',
        className ?? '',
      )}
    >
      <div className={cn('max-w-prose-lff', alinhamento === 'center' ? 'mx-auto' : '')}>
        {label ? (
          <p className="t-label text-brand-ink mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-brand-border" aria-hidden="true" />
            {label}
          </p>
        ) : null}
        <Tag className="t-display-sm">{titulo}</Tag>
        {texto ? <p className="t-lead text-ink-muted mt-5">{texto}</p> : null}
      </div>
      {acao ? <div className="shrink-0">{acao}</div> : null}
    </div>
  )
}
