import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'

const tons: Record<Tone, string> = {
  neutral: 'border-border text-ink-muted',
  brand: 'border-brand-border text-brand-ink',
  success: 'border-success text-success',
  warning: 'border-warning text-warning',
  danger: 'border-danger text-danger',
  info: 'border-info text-info',
}

const pontos: Record<Tone, string> = {
  neutral: 'bg-ink-faint',
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
}

/** Rotula um estado ou uma categoria em ate duas palavras. A cor reforca, o texto informa. */
export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  className,
}: {
  children: ReactNode
  tone?: Tone
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 border px-3 py-1 t-label rounded-full',
        tons[tone],
        className ?? '',
      )}
    >
      {dot ? <span className={cn('h-1.5 w-1.5 rounded-full', pontos[tone])} aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
