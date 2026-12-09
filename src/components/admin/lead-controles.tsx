'use client'

import { useActionState, useTransition } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/field'
import { adicionarNota, mudarStatusLead, type EstadoForm } from '@/lib/admin/actions'
import { LEAD_STATUS, type LeadStatus } from '@/lib/types'

const inicial: EstadoForm = { ok: false }

export function StatusLead({ id, status }: { id: string; status: LeadStatus }) {
  const [pendente, iniciar] = useTransition()

  return (
    <label className="flex flex-col gap-2">
      <span className="t-label text-ink-muted">Status</span>
      <select
        value={status}
        disabled={pendente}
        onChange={(e) => {
          const valor = e.target.value
          iniciar(() => void mudarStatusLead(id, valor))
        }}
        className="h-[44px] rounded-sm border border-border bg-surface-sunken px-4 text-ink"
      >
        {Object.entries(LEAD_STATUS).map(([valor, rotulo]) => (
          <option key={valor} value={valor}>
            {rotulo}
          </option>
        ))}
      </select>
    </label>
  )
}

export function FormNota({ leadId }: { leadId: string }) {
  const [estado, acao, pendente] = useActionState(adicionarNota, inicial)

  return (
    <form action={acao} className="flex flex-col gap-4">
      <input type="hidden" name="leadId" value={leadId} />
      <Textarea
        label="Nova observação"
        name="texto"
        rows={3}
        required
        erro={estado.campos?.texto}
        key={estado.ok ? 'limpo' : 'edicao'}
      />
      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}
      {estado.ok && estado.mensagem ? <Alert tone="success">{estado.mensagem}</Alert> : null}
      <Button type="submit" loading={pendente} loadingLabel="Salvando...">
        Registrar observação
      </Button>
    </form>
  )
}
