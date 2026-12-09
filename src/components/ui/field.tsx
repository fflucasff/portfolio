'use client'

import { useId } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const controle =
  'w-full bg-surface-sunken border border-border text-ink rounded-sm px-4 ' +
  'placeholder:text-ink-faint transition-colors duration-200 ' +
  'hover:border-border-strong disabled:opacity-50 disabled:cursor-not-allowed'

function Envoltorio({
  id,
  label,
  dica,
  erro,
  obrigatorio,
  children,
}: {
  id: string
  label: string
  dica?: string
  erro?: string
  obrigatorio?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-label text-ink-muted">
        {label}
        {/* O asterisco e marca visual. Quem usa leitor de tela recebe a
            obrigatoriedade pelo proprio `required` do controle, e nao ouve
            "asterisco" no meio do nome do campo. */}
        {obrigatorio ? (
          <span className="text-brand-ink" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {children}
      {dica && !erro ? <p className="t-caption text-ink-faint">{dica}</p> : null}
      {erro ? (
        <p id={`${id}-erro`} className="t-caption text-danger" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  )
}

type Base = { label: string; dica?: string; erro?: string }

export function Input({
  label,
  dica,
  erro,
  className,
  ...props
}: Base & ComponentPropsWithoutRef<'input'>) {
  const gerado = useId()
  const id = props.id ?? gerado
  return (
    <Envoltorio id={id} label={label} dica={dica} erro={erro} obrigatorio={props.required}>
      <input
        {...props}
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(controle, 'h-[44px]', erro ? 'border-danger' : '', className ?? '')}
      />
    </Envoltorio>
  )
}

export function Textarea({
  label,
  dica,
  erro,
  className,
  ...props
}: Base & ComponentPropsWithoutRef<'textarea'>) {
  const gerado = useId()
  const id = props.id ?? gerado
  return (
    <Envoltorio id={id} label={label} dica={dica} erro={erro} obrigatorio={props.required}>
      <textarea
        {...props}
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(controle, 'py-3 min-h-[120px] resize-y', erro ? 'border-danger' : '', className ?? '')}
      />
    </Envoltorio>
  )
}

export function Select({
  label,
  dica,
  erro,
  children,
  className,
  ...props
}: Base & ComponentPropsWithoutRef<'select'>) {
  const gerado = useId()
  const id = props.id ?? gerado
  return (
    <Envoltorio id={id} label={label} dica={dica} erro={erro} obrigatorio={props.required}>
      <select
        {...props}
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={cn(controle, 'h-[44px] pr-10 appearance-none', erro ? 'border-danger' : '', className ?? '')}
      >
        {children}
      </select>
    </Envoltorio>
  )
}

export function Checkbox({
  label,
  erro,
  className,
  ...props
}: { label: ReactNode; erro?: string } & ComponentPropsWithoutRef<'input'>) {
  const gerado = useId()
  const id = props.id ?? gerado
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <input
          {...props}
          type="checkbox"
          id={id}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={cn(
            'mt-1 h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-xs border border-border-strong bg-surface-sunken',
            'checked:bg-brand checked:border-brand',
            'checked:bg-[url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27 fill=%27%23080808%27><path d=%27M8 13.2 4.8 10l-1.3 1.3L8 15.8l8.5-8.5-1.3-1.3z%27/></svg>")] bg-center bg-no-repeat',
            erro ? 'border-danger' : '',
            className ?? '',
          )}
        />
        <label htmlFor={id} className="t-body-sm text-ink-muted cursor-pointer">
          {label}
        </label>
      </div>
      {erro ? (
        <p id={`${id}-erro`} className="t-caption text-danger" role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  )
}
