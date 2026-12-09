import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function PageHeader({
  titulo,
  texto,
  acao,
}: {
  titulo: string
  texto?: string
  acao?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="t-h1">{titulo}</h1>
        {texto ? <p className="t-body-sm text-ink-muted mt-2 max-w-prose-lff">{texto}</p> : null}
      </div>
      {acao ? <div className="shrink-0">{acao}</div> : null}
    </div>
  )
}

/** Indicador do dashboard. Sempre com a origem do numero. */
export function MetricCard({
  rotulo,
  valor,
  nota,
}: {
  rotulo: string
  valor: string | number
  nota?: string
}) {
  return (
    <div className="border border-border-subtle bg-surface p-5">
      <p className="t-label text-ink-faint">{rotulo}</p>
      <p className="t-data-lg mt-3 text-ink">{valor}</p>
      {nota ? <p className="t-caption text-ink-faint mt-2">{nota}</p> : null}
    </div>
  )
}

export function Painel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('border border-border-subtle bg-surface', className ?? '')}>{children}</div>
  )
}

export function TabelaVazia({ texto }: { texto: string }) {
  return (
    <tr>
      <td colSpan={99} className="px-5 py-12 text-center">
        <p className="t-body-sm text-ink-muted">{texto}</p>
      </td>
    </tr>
  )
}

export function Th({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th
      scope="col"
      className={cn(
        'border-b border-border-subtle px-5 py-3 text-left t-label text-ink-faint',
        className ?? '',
      )}
    >
      {children}
    </th>
  )
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <td className={cn('border-b border-border-subtle px-5 py-4 t-body-sm align-top', className ?? '')}>
      {children}
    </td>
  )
}
