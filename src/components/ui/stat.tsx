'use client'

import { useEffect, useRef, useState } from 'react'
import type { Stat as StatTipo } from '@/lib/types'

/**
 * Indicador de autoridade.
 *
 * O valor chega formatado. A contagem so acontece quando o valor e um numero
 * inteiro e quando a pessoa nao pediu menos movimento ao sistema.
 */
export function StatBloco({ stat, indice }: { stat: StatTipo; indice: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const numero = Number(stat.valor.replace(/\D/g, ''))
  const contavel = /^\d+$/.test(stat.valor) && numero > 0 && numero <= 100000
  const [exibido, setExibido] = useState(contavel ? '0' : stat.valor)

  useEffect(() => {
    if (!contavel) {
      setExibido(stat.valor)
      return
    }
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduzir) {
      setExibido(stat.valor)
      return
    }

    const alvo = ref.current
    if (!alvo) return

    let quadro = 0
    let iniciado = false
    const duracao = 1100

    const animar = (inicio: number) => {
      const passo = (agora: number) => {
        const t = Math.min(1, (agora - inicio) / duracao)
        const eased = 1 - Math.pow(1 - t, 3)
        setExibido(String(Math.round(numero * eased)))
        if (t < 1) quadro = requestAnimationFrame(passo)
      }
      quadro = requestAnimationFrame(passo)
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting && !iniciado) {
            iniciado = true
            animar(performance.now())
            observador.disconnect()
          }
        }
      },
      { threshold: 0.4 },
    )
    observador.observe(alvo)

    return () => {
      observador.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [contavel, numero, stat.valor])

  return (
    <div
      ref={ref}
      className="group relative flex flex-col gap-3 border-t border-border-subtle pt-8"
    >
      <span className="t-label text-ink-faint" aria-hidden="true">
        {String(indice + 1).padStart(2, '0')}
      </span>
      <p className="font-mono font-medium leading-none tracking-tight text-ink text-[clamp(38px,6vw,64px)]">
        {stat.prefixo}
        <span>{exibido}</span>
        {stat.sufixo}
      </p>
      <p className="t-h5 uppercase tracking-[0.12em] text-ink">{stat.titulo}</p>
      {/* Nenhum numero sem fonte: a descricao e a origem do dado. */}
      <p className="t-caption text-ink-faint max-w-[34ch]">{stat.descricao}</p>
    </div>
  )
}
