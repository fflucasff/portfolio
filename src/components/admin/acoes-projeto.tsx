'use client'

import { useState, useTransition } from 'react'
import { ChevronDown, ChevronUp, Copy, Trash2 } from 'lucide-react'
import {
  duplicarProjeto,
  excluirProjeto,
  mudarStatusProjeto,
  reordenarDestaque,
} from '@/lib/admin/actions'
import type { ProjectStatus } from '@/lib/types'

const botao =
  'inline-flex h-8 items-center gap-1.5 rounded-sm border border-border px-2.5 t-micro ' +
  'text-ink-muted transition-colors hover:border-border-strong hover:text-ink disabled:opacity-50'

export function AcoesProjeto({
  slug,
  nome,
  status,
  destaque,
}: {
  slug: string
  nome: string
  status: ProjectStatus
  destaque: boolean
}) {
  const [pendente, iniciar] = useTransition()
  const [confirmando, setConfirmando] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status !== 'publicado' ? (
        <button
          type="button"
          className={botao}
          disabled={pendente}
          onClick={() => iniciar(() => void mudarStatusProjeto(slug, 'publicado'))}
        >
          Publicar
        </button>
      ) : (
        <button
          type="button"
          className={botao}
          disabled={pendente}
          onClick={() => iniciar(() => void mudarStatusProjeto(slug, 'rascunho'))}
        >
          Despublicar
        </button>
      )}

      {status !== 'arquivado' ? (
        <button
          type="button"
          className={botao}
          disabled={pendente}
          onClick={() => iniciar(() => void mudarStatusProjeto(slug, 'arquivado'))}
        >
          Arquivar
        </button>
      ) : null}

      {destaque ? (
        <>
          <button
            type="button"
            className={botao}
            disabled={pendente}
            aria-label={`Subir ${nome} entre os destaques`}
            onClick={() => iniciar(() => void reordenarDestaque(slug, 'cima'))}
          >
            <ChevronUp size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={botao}
            disabled={pendente}
            aria-label={`Descer ${nome} entre os destaques`}
            onClick={() => iniciar(() => void reordenarDestaque(slug, 'baixo'))}
          >
            <ChevronDown size={13} aria-hidden="true" />
          </button>
        </>
      ) : null}

      <button
        type="button"
        className={botao}
        disabled={pendente}
        onClick={() => iniciar(() => void duplicarProjeto(slug))}
      >
        <Copy size={13} aria-hidden="true" />
        Duplicar
      </button>

      {confirmando ? (
        <span className="inline-flex items-center gap-2">
          <span className="t-micro text-danger">Excluir {nome}?</span>
          <button
            type="button"
            className="inline-flex h-8 items-center rounded-sm bg-danger px-2.5 t-micro text-ink-on-status"
            disabled={pendente}
            onClick={() => iniciar(() => void excluirProjeto(slug))}
          >
            Confirmar
          </button>
          <button type="button" className={botao} onClick={() => setConfirmando(false)}>
            Cancelar
          </button>
        </span>
      ) : (
        <button
          type="button"
          className={botao}
          disabled={pendente}
          onClick={() => setConfirmando(true)}
        >
          <Trash2 size={13} aria-hidden="true" />
          Excluir
        </button>
      )}
    </div>
  )
}
