'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { stackTecnologico } from '@/content/site'

const tecnologias = stackTecnologico.flatMap((grupo) => grupo.itens)

export function Tecnologias() {
  const [pausado, definirPausa] = useState(false)
  const Icone = pausado ? Play : Pause

  return (
    <section aria-label="Tecnologias da LFF" className="flex items-center gap-4 border-b border-border-subtle px-5 py-5">
      <button
        type="button"
        className="rounded-full border border-brand-border p-3 text-brand-ink motion-reduce:hidden"
        aria-label={pausado ? 'Retomar tecnologias' : 'Pausar tecnologias'}
        onClick={() => definirPausa(!pausado)}
      >
        <Icone size={16} aria-hidden="true" />
      </button>
      <div className="lff-faixa min-w-0 flex-1 overflow-hidden">
        <div className="lff-trilho" data-pausado={pausado}>
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
              {tecnologias.map((nome) => (
                <li key={nome} className="flex items-center whitespace-nowrap font-mono text-sm text-ink-muted md:text-base">
                  <span aria-hidden="true" className="mx-6 text-brand-ink">✳</span>
                  {nome}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
