'use client'

import { useMemo, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox, Input, Textarea } from '@/components/ui/field'
import { capturarAtribuicao, track } from '@/lib/tracking'

const inicial = {
  nome: '',
  email: '',
  whatsapp: '',
  empresa: '',
  descricao: '',
  privacidade: false,
  website: '',
}

/** Formulario curto de contato. Grava o mesmo registro de lead do briefing. */
export function ContatoForm({ whatsappHref }: { whatsappHref: string }) {
  const [valores, setValores] = useState(inicial)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)

  const atribuicao = useMemo(() => (typeof window === 'undefined' ? null : capturarAtribuicao()), [])

  function definir<K extends keyof typeof inicial>(campo: K, valor: (typeof inicial)[K]) {
    setValores((v) => ({ ...v, [campo]: valor }))
    setErros((e) => {
      if (!e[campo as string]) return e
      const copia = { ...e }
      delete copia[campo as string]
      return copia
    })
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault()
    const novos: Record<string, string> = {}
    if (valores.nome.trim().length < 2) novos.nome = 'Informe o seu nome.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email)) novos.email = 'Informe um e-mail válido.'
    if ((valores.whatsapp.match(/\d/g) ?? []).length < 10) novos.whatsapp = 'Informe o WhatsApp com DDD.'
    if (valores.descricao.trim().length < 10) novos.descricao = 'Escreva ao menos uma frase.'
    if (!valores.privacidade) novos.privacidade = 'É preciso concordar com a política de privacidade.'
    setErros(novos)
    if (Object.keys(novos).length > 0) return

    setEnviando(true)
    setErroGeral(null)

    try {
      const resposta = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...valores, ...(atribuicao ?? {}), origemFormulario: 'contato' }),
      })
      const dados: { ok: boolean; erro?: string; campos?: Record<string, string> } = await resposta.json()

      if (!resposta.ok || !dados.ok) {
        if (dados.campos) setErros(dados.campos)
        setErroGeral(dados.erro ?? 'Não foi possível enviar agora.')
        return
      }

      track('lead_created', { origem: 'contato' })
      setEnviado(true)
    } catch {
      setErroGeral('Falha de conexão. Chame no WhatsApp que a conversa começa na hora.')
    } finally {
      setEnviando(false)
    }
  }

  if (enviado) {
    return (
      <div className="border border-brand-border bg-surface p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-ink-on-brand">
          <Check size={22} aria-hidden="true" />
        </span>
        <h2 className="t-h2 mt-5">Mensagem registrada.</h2>
        <p className="t-body text-ink-muted mt-3">
          A LFF responde em até um dia útil. Se quiser adiantar, o WhatsApp está aberto.
        </p>
        <Button
          href={whatsappHref}
          variant="secondary"
          className="mt-6"
          icon={<MessageCircle size={16} aria-hidden="true" />}
        >
          Falar no WhatsApp
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-6">
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="contato-hp">Não preencha este campo</label>
        <input
          id="contato-hp"
          tabIndex={-1}
          autoComplete="off"
          value={valores.website}
          onChange={(e) => definir('website', e.target.value)}
        />
      </div>

      <Input
        label="Nome"
        required
        autoComplete="name"
        value={valores.nome}
        onChange={(e) => definir('nome', e.target.value)}
        erro={erros.nome}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="E-mail"
          required
          type="email"
          autoComplete="email"
          value={valores.email}
          onChange={(e) => definir('email', e.target.value)}
          erro={erros.email}
        />
        <Input
          label="WhatsApp"
          required
          type="tel"
          autoComplete="tel"
          placeholder="(35) 99999-9999"
          value={valores.whatsapp}
          onChange={(e) => definir('whatsapp', e.target.value)}
          erro={erros.whatsapp}
        />
      </div>
      <Input
        label="Empresa"
        autoComplete="organization"
        value={valores.empresa}
        onChange={(e) => definir('empresa', e.target.value)}
      />
      <Textarea
        label="Como a LFF pode ajudar?"
        required
        rows={6}
        value={valores.descricao}
        onChange={(e) => definir('descricao', e.target.value)}
        erro={erros.descricao}
        dica="Pode mandar o link do site atual, um print ou só a ideia solta."
      />
      <Checkbox
        label={
          <>
            Li e concordo com a{' '}
            <a href="/privacidade" className="underline hover:text-ink">
              política de privacidade
            </a>
            .
          </>
        }
        checked={valores.privacidade}
        onChange={(e) => definir('privacidade', e.target.checked)}
        erro={erros.privacidade}
      />

      {erroGeral ? (
        <Alert tone="danger" titulo="Não deu para enviar">
          {erroGeral}{' '}
          <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </a>
          .
        </Alert>
      ) : null}

      <div>
        <Button type="submit" variant="primary" size="lg" loading={enviando} loadingLabel="Enviando...">
          Enviar mensagem
        </Button>
      </div>
    </form>
  )
}
