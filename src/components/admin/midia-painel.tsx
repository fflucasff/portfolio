'use client'

import { useActionState, useRef, useState, useTransition } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/field'
import { atualizarMidia, enviarMidia, excluirMidia, type EstadoForm } from '@/lib/admin/actions'
import { cn } from '@/lib/utils'

const inicial: EstadoForm = { ok: false }

export type Asset = {
  id: string
  url: string
  nomeArquivo: string
  mime: string
  tamanho: number
  largura: number | null
  altura: number | null
  alt: string | null
  legenda: string | null
  pasta: string | null
  emUso: boolean
}

function tamanhoLegivel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export function MidiaPainel({ assets }: { assets: Asset[] }) {
  const [estado, acao, pendente] = useActionState(enviarMidia, inicial)
  const [arrastando, setArrastando] = useState(false)
  const [selecionado, setSelecionado] = useState<Asset | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <div className="flex flex-col gap-8">
      <form ref={formRef} action={acao} className="flex flex-col gap-4">
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setArrastando(true)
          }}
          onDragLeave={() => setArrastando(false)}
          onDrop={(e) => {
            e.preventDefault()
            setArrastando(false)
            if (inputRef.current && e.dataTransfer.files.length > 0) {
              inputRef.current.files = e.dataTransfer.files
            }
          }}
          className={cn(
            'flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-6 py-12 text-center transition-colors',
            arrastando ? 'border-brand bg-brand-subtle' : 'border-border',
          )}
        >
          <Upload size={22} className="text-ink-faint" aria-hidden="true" />
          <p className="t-body-sm text-ink">Arraste as imagens aqui ou escolha os arquivos</p>
          <p className="t-caption text-ink-faint">JPG, PNG, WebP, AVIF ou GIF. Até 8 MB cada.</p>
          <input
            ref={inputRef}
            type="file"
            name="arquivos"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            className="mt-2 t-body-sm text-ink-muted file:mr-3 file:rounded-sm file:border file:border-border file:bg-surface-raised file:px-3 file:py-1.5 file:text-ink"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <Input label="Pasta" name="pasta" placeholder="projetos" dica="Opcional. Só letras, números e hífen." />
          <Input label="Texto alternativo padrão" name="alt" placeholder="Descrição da imagem" />
          <Button type="submit" variant="primary" loading={pendente} loadingLabel="Enviando...">
            Enviar
          </Button>
        </div>

        {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}
        {estado.ok && estado.mensagem ? <Alert tone="success">{estado.mensagem}</Alert> : null}
      </form>

      {assets.length === 0 ? (
        <p className="t-body-sm text-ink-muted">Nenhum arquivo enviado ainda.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {assets.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => setSelecionado(asset)}
              className="group overflow-hidden rounded-sm border border-border-subtle bg-surface text-left transition-colors hover:border-border-strong"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset.url}
                alt={asset.alt ?? ''}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="block truncate px-3 py-2 t-caption text-ink-muted">
                {asset.nomeArquivo}
              </span>
            </button>
          ))}
        </div>
      )}

      {selecionado ? <Detalhe asset={selecionado} aoFechar={() => setSelecionado(null)} /> : null}
    </div>
  )
}

function Detalhe({ asset, aoFechar }: { asset: Asset; aoFechar: () => void }) {
  const [estado, acao, pendente] = useActionState(atualizarMidia, inicial)
  const [excluindo, iniciar] = useTransition()

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${asset.nomeArquivo}`}
      className="fixed inset-0 z-modal flex items-center justify-center p-6"
      style={{ background: 'var(--scrim)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar()
      }}
    >
      <div className="max-h-full w-full max-w-[640px] overflow-y-auto border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <h2 className="t-h4 truncate">{asset.nomeArquivo}</h2>
          <button type="button" onClick={aoFechar} className="t-label text-ink-muted hover:text-ink">
            Fechar
          </button>
        </div>

        <div className="p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset.url}
            alt={asset.alt ?? ''}
            className="w-full border border-border-subtle object-contain"
          />

          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <dt className="t-label text-ink-faint">Dimensões</dt>
              <dd className="t-body-sm font-mono text-ink">
                {asset.largura && asset.altura ? `${asset.largura} × ${asset.altura}` : '—'}
              </dd>
            </div>
            <div>
              <dt className="t-label text-ink-faint">Tamanho</dt>
              <dd className="t-body-sm font-mono text-ink">{tamanhoLegivel(asset.tamanho)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="t-label text-ink-faint">Caminho</dt>
              <dd className="t-body-sm break-all font-mono text-ink">{asset.url}</dd>
            </div>
          </dl>

          <form action={acao} className="mt-6 flex flex-col gap-4">
            <input type="hidden" name="id" value={asset.id} />
            <Input label="Texto alternativo" name="alt" defaultValue={asset.alt ?? ''} />
            <Input label="Legenda" name="legenda" defaultValue={asset.legenda ?? ''} />
            {estado.ok && estado.mensagem ? <Alert tone="success">{estado.mensagem}</Alert> : null}
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" loading={pendente} loadingLabel="Salvando...">
                Salvar
              </Button>
              {asset.emUso ? (
                <span className="t-caption text-ink-faint">
                  Em uso por um projeto ou produto. Não pode ser excluída.
                </span>
              ) : (
                <button
                  type="button"
                  disabled={excluindo}
                  onClick={() => {
                    if (confirm(`Excluir ${asset.nomeArquivo}? O arquivo sai do disco.`)) {
                      iniciar(() => {
                        void excluirMidia(asset.id)
                        aoFechar()
                      })
                    }
                  }}
                  className="ml-auto inline-flex items-center gap-2 t-body-sm text-danger hover:underline"
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Excluir
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
