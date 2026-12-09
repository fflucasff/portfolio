'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox, Input, Select, Textarea } from '@/components/ui/field'
import { MediaField, type ItemMidia } from './media-field'
import { salvarProjeto, type EstadoForm } from '@/lib/admin/actions'
import { PROJECT_NATURE, PROJECT_STATUS, SHOWCASE_LAYOUT, type Project } from '@/lib/types'

const inicial: EstadoForm = { ok: false }

function Secao({ titulo, texto, children }: { titulo: string; texto?: string; children: React.ReactNode }) {
  return (
    <section className="border border-border-subtle bg-surface">
      <div className="border-b border-border-subtle px-6 py-4">
        <h2 className="t-h4">{titulo}</h2>
        {texto ? <p className="t-caption text-ink-faint mt-1">{texto}</p> : null}
      </div>
      <div className="flex flex-col gap-6 p-6">{children}</div>
    </section>
  )
}

export function ProjetoForm({
  projeto,
  biblioteca,
}: {
  projeto?: Project
  biblioteca: ItemMidia[]
}) {
  const [estado, acao, pendente] = useActionState(salvarProjeto, inicial)
  const e = estado.campos ?? {}

  return (
    <form action={acao} className="flex flex-col gap-6" noValidate>
      {projeto ? <input type="hidden" name="slugOriginal" value={projeto.slug} /> : null}

      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}

      <Secao titulo="Identificação">
        <div className="grid gap-6 md:grid-cols-2">
          <Input label="Nome do projeto" name="nome" required defaultValue={projeto?.nome} erro={e.nome} />
          <Input
            label="Slug"
            name="slug"
            required
            defaultValue={projeto?.slug}
            erro={e.slug}
            dica="Endereço público: /projetos/slug"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Input
            label="Cliente"
            name="cliente"
            defaultValue={projeto?.cliente}
            erro={e.cliente}
            dica="Só preencha com autorização do cliente."
          />
          <Input label="Segmento" name="segmento" required defaultValue={projeto?.segmento} erro={e.segmento} />
          <Input
            label="Categoria"
            name="categoria"
            required
            defaultValue={projeto?.categoria}
            erro={e.categoria}
            dica="Ex.: Site institucional, Landing page."
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Select label="Natureza" name="natureza" defaultValue={projeto?.natureza ?? 'comercial'}>
            {Object.entries(PROJECT_NATURE).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </Select>
          <Select label="Status" name="status" defaultValue={projeto?.status ?? 'rascunho'}>
            {Object.entries(PROJECT_STATUS).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </Select>
          <Input label="Ano" name="ano" required defaultValue={projeto?.ano} erro={e.ano} inputMode="numeric" />
        </div>
      </Secao>

      <Secao titulo="Apresentação" texto="Como o projeto aparece na listagem e na página do caso.">
        <Textarea
          label="Resumo"
          name="resumo"
          required
          rows={3}
          defaultValue={projeto?.resumo}
          erro={e.resumo}
          dica="Uma frase. Aparece no card e na meta description."
        />
        <MediaField
          name="capa"
          label="Imagem de capa"
          required
          defaultValue={projeto?.capa}
          biblioteca={biblioteca}
          erro={e.capa}
        />
        <Input
          label="Texto alternativo da capa"
          name="capaAlt"
          required
          defaultValue={projeto?.capaAlt}
          erro={e.capaAlt}
          dica="Descreve a imagem para quem usa leitor de tela."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Select label="Layout de apresentação" name="layout" defaultValue={projeto?.layout ?? 'browser-window'}>
            {Object.entries(SHOWCASE_LAYOUT).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </Select>
          <Input
            label="Cor de destaque"
            name="corDestaque"
            defaultValue={projeto?.corDestaque}
            erro={e.corDestaque}
            placeholder="#1c1a17"
            dica="Fundo da moldura. Preserva a identidade do projeto."
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Input
            label="Ordem de exibição"
            name="ordem"
            type="number"
            min={0}
            max={999}
            defaultValue={projeto?.ordem ?? 100}
            erro={e.ordem}
            dica="Menor aparece primeiro."
          />
          <div className="flex items-end pb-3">
            <Checkbox label="Projeto em destaque na home" name="destaque" defaultChecked={projeto?.destaque} />
          </div>
        </div>
      </Secao>

      <Secao titulo="Estudo de caso" texto="Cada bloco preenchido vira uma seção na página do projeto.">
        <Textarea label="Contexto" name="contexto" rows={3} defaultValue={projeto?.contexto} />
        <Textarea label="Participação da LFF" name="participacao" rows={2} defaultValue={projeto?.participacao} />
        <Textarea label="Problema" name="problema" rows={3} defaultValue={projeto?.problema} />
        <Textarea label="Solução" name="solucao" rows={3} defaultValue={projeto?.solucao} />
        <Textarea label="Decisão de design" name="decisao" rows={3} defaultValue={projeto?.decisao} />
        <Textarea
          label="Resultado técnico"
          name="resultado"
          rows={3}
          defaultValue={projeto?.resultado}
          dica="Resultado comprovável. Sem número que não possa ser verificado."
        />
        <Textarea label="Descrição completa" name="descricao" rows={4} defaultValue={projeto?.descricao} />
      </Secao>

      <Secao titulo="Técnico">
        <Textarea
          label="Funcionalidades"
          name="funcionalidades"
          rows={4}
          defaultValue={projeto?.funcionalidades.join('\n')}
          dica="Uma por linha."
        />
        <Textarea
          label="Tecnologias"
          name="tecnologias"
          rows={3}
          defaultValue={projeto?.tecnologias.join('\n')}
          dica="Uma por linha."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Input label="URL pública" name="url" type="url" defaultValue={projeto?.url} erro={e.url} />
          <Input label="URL de demonstração" name="demoUrl" type="url" defaultValue={projeto?.demoUrl} erro={e.demoUrl} />
          <Input label="Repositório" name="repoUrl" type="url" defaultValue={projeto?.repoUrl} erro={e.repoUrl} />
        </div>
      </Secao>

      <Secao titulo="SEO" texto="Deixe em branco para usar o nome e o resumo.">
        <Input label="Title" name="seoTitle" defaultValue={projeto?.seoTitle} erro={e.seoTitle} />
        <Textarea label="Meta description" name="seoDescription" rows={2} defaultValue={projeto?.seoDescription} erro={e.seoDescription} />
        <MediaField
          name="ogImage"
          label="Imagem de compartilhamento"
          defaultValue={projeto?.ogImage}
          biblioteca={biblioteca}
          erro={e.ogImage}
          dica="1200 × 630. Sem valor, usa a capa."
        />
      </Secao>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-border-subtle bg-surface-base/95 py-4 backdrop-blur">
        <Button type="submit" variant="primary" loading={pendente} loadingLabel="Salvando...">
          {projeto ? 'Salvar alterações' : 'Criar projeto'}
        </Button>
        <Link href="/admin/projetos" className="t-body-sm text-ink-muted hover:text-ink">
          Cancelar
        </Link>
        {projeto ? (
          <Link
            href={`/projetos/${projeto.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="t-body-sm text-ink-muted hover:text-brand-ink"
          >
            Ver no site
          </Link>
        ) : null}
      </div>
    </form>
  )
}
