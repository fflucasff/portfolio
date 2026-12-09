import type { ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tone = 'info' | 'success' | 'warning' | 'danger'

const estilos: Record<Tone, { caixa: string; icone: ReactNode }> = {
  info: { caixa: 'border-info bg-info-subtle text-ink', icone: <Info size={18} aria-hidden="true" /> },
  success: {
    caixa: 'border-success bg-success-subtle text-ink',
    icone: <CheckCircle2 size={18} aria-hidden="true" />,
  },
  warning: {
    caixa: 'border-warning bg-warning-subtle text-ink',
    icone: <AlertTriangle size={18} aria-hidden="true" />,
  },
  danger: {
    caixa: 'border-danger bg-danger-subtle text-ink',
    icone: <XCircle size={18} aria-hidden="true" />,
  },
}

export function Alert({
  tone = 'info',
  titulo,
  children,
  className,
}: {
  tone?: Tone
  titulo?: string
  children?: ReactNode
  className?: string
}) {
  const estilo = estilos[tone]
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('flex gap-3 border rounded-md px-4 py-3', estilo.caixa, className ?? '')}
    >
      <span className="mt-0.5 shrink-0">{estilo.icone}</span>
      <div className="min-w-0">
        {titulo ? <p className="t-h5 mb-1">{titulo}</p> : null}
        {children ? <div className="t-body-sm text-ink-muted">{children}</div> : null}
      </div>
    </div>
  )
}
