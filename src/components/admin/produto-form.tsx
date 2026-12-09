'use client'

import { useActionState, useTransition } from 'react'
import Link from 'next/link'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox, Input, Select, Textarea } from '@/components/ui/field'
import { MediaField, type ItemMidia } from './media-field'
import { excluirProduto, salvarProduto, type EstadoForm } from '@/lib/admin/actions'
import { PRODUCT_STAGE, type Product } from '@/lib/types'

const inicial: EstadoForm = { ok: false }

export function ProdutoForm({ produto, biblioteca }: { produto?: Product; biblioteca: ItemMidia[] }) {
  const [estado, acao, pendente] = useActionState(salvarProduto, inicial)
  const [excluindo, iniciarExclusao] = useTransition()
  const e = estado.campos ?? {}

  return (
    <form action={acao} className="flex max-w-[840px] flex-col gap-6" noValidate>
      {produto ? <input type="hidden" name="slugOriginal" value={produto.slug} /> : null}
      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}

      <div className="grid gap-6 md:grid-cols-2">
        <Input label="Nome" name="nome" required defaultValue={produto?.nome} erro={e.nome} />
        <Input label="Slug" name="slug" required defaultValue={produto?.slug} erro={e.slug} />
      </div>

      <Input label="Chamada" name="tagline" required defaultValue={produto?.tagline} erro={e.tagline} />
      <Textarea
        label="O que resolve"
        name="problema"
        rows={3}
        required
        defaultValue={produto?.problema}
        erro={e.problema}
      />
      <Textarea
        label="Como funciona"
        name="descricao"
        rows={4}
        required
        defaultValue={produto?.descricao}
        erro={e.descricao}
      />
      <Input label="Para quem" name="publico" required defaultValue={produto?.publico} erro={e.publico} />

      <div className="grid gap-6 md:grid-cols-3">
        <Select label="Estágio" name="estagio" defaultValue={produto?.estagio ?? 'conceito'}>
          {Object.entries(PRODUCT_STAGE).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>
              {rotulo}
            </option>
          ))}
        </Select>
        <Input label="URL" name="url" type="url" defaultValue={produto?.url} erro={e.url} />
        <Input
          label="Ordem"
          name="ordem"
          type="number"
          min={0}
          max={999}
          defaultValue={produto?.ordem ?? 100}
          erro={e.ordem}
        />
      </div>

      <MediaField
        name="capa"
        label="Imagem"
        defaultValue={produto?.capa}
        biblioteca={biblioteca}
        erro={e.capa}
      />
      <Input label="Texto alternativo da imagem" name="capaAlt" defaultValue={produto?.capaAlt} erro={e.capaAlt} />
      <Textarea
        label="Tecnologias"
        name="tecnologias"
        rows={3}
        defaultValue={produto?.tecnologias.join('\n')}
        dica="Uma por linha."
      />

      <Checkbox
        label="Publicado no LFF Labs"
        name="publicado"
        defaultChecked={produto?.publicado}
      />

      <div className="flex flex-wrap items-center gap-4 border-t border-border-subtle pt-6">
        <Button type="submit" variant="primary" loading={pendente} loadingLabel="Salvando...">
          {produto ? 'Salvar alterações' : 'Criar produto'}
        </Button>
        <Link href="/admin/produtos" className="t-body-sm text-ink-muted hover:text-ink">
          Cancelar
        </Link>
        {produto ? (
          <button
            type="button"
            disabled={excluindo}
            onClick={() => {
              if (confirm(`Excluir ${produto.nome}? A ação não pode ser desfeita.`)) {
                iniciarExclusao(() => void excluirProduto(produto.slug))
              }
            }}
            className="ml-auto t-body-sm text-danger hover:underline"
          >
            Excluir produto
          </button>
        ) : null}
      </div>
    </form>
  )
}
