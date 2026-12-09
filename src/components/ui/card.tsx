import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Card({
  children,
  className,
  interativo = false,
}: {
  children: ReactNode
  className?: string
  interativo?: boolean
}) {
  return (
    <div
      className={cn(
        'border border-border-subtle bg-surface rounded-lg',
        interativo
          ? 'transition-[border-color,background-color] duration-300 ease-lff hover:border-border-strong hover:bg-surface-raised'
          : '',
        className ?? '',
      )}
    >
      {children}
    </div>
  )
}
