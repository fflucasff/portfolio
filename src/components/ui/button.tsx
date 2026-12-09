import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-sm ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-lff ' +
  'disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap'

const variantes: Record<Variant, string> = {
  // Um unico preenchimento de marca por tela: este é o lugar dele.
  primary:
    'bg-brand text-ink-on-brand hover:bg-brand-hover active:bg-brand-press border border-transparent',
  secondary:
    'bg-surface-raised text-ink border border-border-strong hover:bg-surface-overlay active:bg-surface',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-surface-raised active:bg-surface-overlay',
  danger:
    'bg-danger text-ink-on-status hover:opacity-90 active:opacity-80 border border-transparent',
}

const tamanhos: Record<Size, string> = {
  sm: 'h-[34px] px-4 text-[13px]',
  md: 'h-[44px] px-6 text-[15px]',
  lg: 'h-[54px] px-8 text-[16px]',
}

type Comum = {
  variant?: Variant
  size?: Size
  block?: boolean
  icon?: ReactNode
  iconAfter?: ReactNode
  children: ReactNode
  className?: string
}

type BotaoProps = Comum &
  Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'> & {
    href?: undefined
    loading?: boolean
    /** Rotulo exibido durante o carregamento. Mantem a largura do botao. */
    loadingLabel?: string
  }

type LinkProps = Comum &
  Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'className' | 'href'> & {
    href: string
    external?: boolean
  }

export function Button(props: BotaoProps | LinkProps) {
  const { variant = 'secondary', size = 'md', block, icon, iconAfter, children, className } = props
  const classes = cn(
    base,
    variantes[variant],
    tamanhos[size],
    block ? 'w-full' : '',
    className ?? '',
  )

  if ('href' in props && props.href !== undefined) {
    const { href, external, variant: _v, size: _s, block: _b, icon: _i, iconAfter: _a, children: _c, className: _cl, ...rest } = props
    const externo = external ?? /^https?:\/\//.test(href)
    if (externo) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {icon}
          {children}
          {iconAfter}
        </a>
      )
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {icon}
        {children}
        {iconAfter}
      </Link>
    )
  }

  const {
    loading,
    loadingLabel,
    variant: _v2,
    size: _s2,
    block: _b2,
    icon: _i2,
    iconAfter: _a2,
    children: _c2,
    className: _cl2,
    ...rest
  } = props as BotaoProps
  return (
    <button className={classes} aria-busy={loading || undefined} disabled={loading || rest.disabled} {...rest}>
      {loading ? (loadingLabel ?? 'Aguarde...') : (
        <>
          {icon}
          {children}
          {iconAfter}
        </>
      )}
    </button>
  )
}
