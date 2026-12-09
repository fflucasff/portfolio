import { cn } from '@/lib/utils'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn('bg-surface-raised rounded-sm animate-pulse', className ?? 'h-4 w-full')}
      aria-hidden="true"
    />
  )
}
