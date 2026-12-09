'use client'

import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ItemMidia = { url: string; alt: string | null; nomeArquivo: string }

/**
 * Campo de imagem com escolha pela biblioteca.
 *
 * Aceita tanto um caminho interno quanto a selecao de um arquivo ja enviado.
 * A previa mostra exatamente o que sera publicado.
 */
export function MediaField({
  name,
  label,
  defaultValue = '',
  biblioteca,
  erro,
  dica,
  required = false,
}: {
  name: string
  label: string
  defaultValue?: string
  biblioteca: ItemMidia[]
  erro?: string
  dica?: string
  required?: boolean
}) {
  const [valor, setValor] = useState(defaultValue)
  const [aberto, setAberto] = useState(false)
  const id = `midia-${name}`

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-label text-ink-muted">
        {label}
        {required ? (
          <span className="text-brand-ink" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>

      <div className="flex gap-3">
        <div className="flex h-[58px] w-[92px] shrink-0 items-center justify-center overflow-hidden border border-border bg-surface-sunken">
          {valor ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={valor} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImageOff size={18} className="text-ink-faint" aria-hidden="true" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input
            id={id}
            name={name}
            value={valor}
            required={required}
            onChange={(e) => setValor(e.target.value)}
            placeholder="/img/projetos/exemplo.jpg"
            aria-invalid={erro ? true : undefined}
            className={cn(
              'h-[44px] w-full rounded-sm border bg-surface-sunken px-4 text-ink placeholder:text-ink-faint',
              erro ? 'border-danger' : 'border-border hover:border-border-strong',
            )}
          />
          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            className="t-label self-start text-ink-muted hover:text-brand-ink"
          >
            {aberto ? 'Fechar biblioteca' : `Escolher da biblioteca (${biblioteca.length})`}
          </button>
        </div>
      </div>

      {aberto ? (
        <div className="mt-2 max-h-[280px] overflow-y-auto border border-border-subtle bg-surface-sunken p-3">
          {biblioteca.length === 0 ? (
            <p className="t-body-sm text-ink-muted">
              Nenhum arquivo na biblioteca. Envie imagens em Mídia.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {biblioteca.map((item) => (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => {
                    setValor(item.url)
                    setAberto(false)
                  }}
                  title={item.nomeArquivo}
                  className={cn(
                    'group overflow-hidden rounded-sm border transition-colors',
                    valor === item.url ? 'border-brand' : 'border-border-subtle hover:border-border-strong',
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.alt ?? ''}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {dica && !erro ? <p className="t-caption text-ink-faint">{dica}</p> : null}
      {erro ? (
        <p className="t-caption text-danger" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  )
}
