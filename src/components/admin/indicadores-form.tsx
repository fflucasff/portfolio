'use client'

import { useActionState, useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox, Input, Textarea } from '@/components/ui/field'
import { excluirIndicador, salvarIndicador, type EstadoForm } from '@/lib/admin/actions'
import type { Stat } from '@/lib/types'

const inicial: EstadoForm = { ok: false }

export function IndicadorForm({ stat }: { stat?: Stat }) {
  const [estado, acao, pendente] = useActionState(salvarIndicador, inicial)
  const [excluindo, iniciar] = useTransition()
  const e = estado.campos ?? {}

  return (
    <form action={acao} className="flex flex-col gap-5 border border-border-subtle bg-surface p-6">
      <div className="grid gap-5 md:grid-cols-[1fr_90px_1fr_110px]">
        <Input
          label="Chave"
          name="chave"
          required
          defaultValue={stat?.chave}
          erro={e.chave}
          readOnly={Boolean(stat)}
          dica={stat ? 'A chave não muda.' : 'Identificador interno.'}
        />
        <Input label="Prefixo" name="prefixo" defaultValue={stat?.prefixo} erro={e.prefixo} />
        <Input label="Valor" name="valor" required defaultValue={stat?.valor} erro={e.valor} />
        <Input label="Sufixo" name="sufixo" defaultValue={stat?.sufixo} erro={e.sufixo} />
      </div>

      <Input label="Título" name="titulo" required defaultValue={stat?.titulo} erro={e.titulo} />
      <Textarea
        label="Fonte do número"
        name="descricao"
        rows={2}
        required
        defaultValue={stat?.descricao}
        erro={e.descricao}
        dica="Nenhum número vai ao ar sem dizer de onde veio."
      />

      <div className="grid gap-5 md:grid-cols-[120px_1fr]">
        <Input
          label="Ordem"
          name="ordem"
          type="number"
          min={0}
          max={999}
          defaultValue={stat?.ordem ?? 100}
          erro={e.ordem}
        />
        <div className="flex items-end pb-3">
          <Checkbox label="Visível no site" name="visivel" defaultChecked={stat?.visivel ?? true} />
        </div>
      </div>

      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}
      {estado.ok && estado.mensagem ? <Alert tone="success">{estado.mensagem}</Alert> : null}

      <div className="flex items-center gap-4">
        <Button type="submit" variant={stat ? 'secondary' : 'primary'} loading={pendente} loadingLabel="Salvando...">
          {stat ? 'Salvar' : 'Criar indicador'}
        </Button>
        {stat ? (
          <button
            type="button"
            disabled={excluindo}
            onClick={() => {
              if (confirm(`Excluir o indicador "${stat.titulo}"?`)) {
                iniciar(() => void excluirIndicador(stat.chave))
              }
            }}
            className="ml-auto inline-flex items-center gap-2 t-body-sm text-danger hover:underline"
          >
            <Trash2 size={15} aria-hidden="true" />
            Excluir
          </button>
        ) : null}
      </div>
    </form>
  )
}
