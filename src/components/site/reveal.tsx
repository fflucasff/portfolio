'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Entrada por scroll.
 *
 * O conteudo nasce visivel no HTML. A classe `lff-reveal` so esconde quando o
 * script de ativacao marcou o documento, entao sem JavaScript nada some, e o
 * rastreador le a pagina inteira. Quem pede menos movimento recebe o conteudo
 * sem transicao, pela regra global de prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  /** Elemento renderizado. Dentro de `ul`/`ol`, use `li`: lista so aceita item de lista. */
  as?: 'div' | 'li' | 'article' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const alvo = ref.current
    if (!alvo) return

    if (typeof IntersectionObserver === 'undefined') {
      alvo.dataset.visivel = 'sim'
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            alvo.dataset.visivel = 'sim'
            observador.disconnect()
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    observador.observe(alvo)
    return () => observador.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      className={cn('lff-reveal', className ?? '')}
      style={delay ? ({ '--reveal-delay': `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
