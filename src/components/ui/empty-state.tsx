import type { ReactNode } from 'react'

/** Estado vazio: toda area de dado do painel tem um. */
export function EmptyState({
  titulo,
  texto,
  acao,
  icone,
}: {
  titulo: string
  texto: string
  acao?: ReactNode
  icone?: ReactNode
}) {
  return (
    <div className="border border-dashed border-border rounded-lg px-6 py-16 text-center">
      {icone ? <div className="mb-4 flex justify-center text-ink-faint">{icone}</div> : null}
      <p className="t-h4">{titulo}</p>
      <p className="t-body-sm text-ink-muted mt-2 mx-auto max-w-prose-lff">{texto}</p>
      {acao ? <div className="mt-6 flex justify-center">{acao}</div> : null}
    </div>
  )
}
