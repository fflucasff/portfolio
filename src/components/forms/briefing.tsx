'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Checkbox, Input, Select, Textarea } from '@/components/ui/field'
import { capturarAtribuicao, track } from '@/lib/tracking'
import { cn } from '@/lib/utils'

const SOLUCOES = [
  { valor: 'website', rotulo: 'Website', texto: 'Site institucional, portfólio ou presenca digital completa.' },
  { valor: 'landing-page', rotulo: 'Landing page', texto: 'Uma página com uma ação só: chamar, agendar ou comprar.' },
  { valor: 'sistema', rotulo: 'Sistema personalizado', texto: 'Quando a planilha já não dá conta da operação.' },
  { valor: 'automacao', rotulo: 'Automacao', texto: 'Trabalho repetido que pode acontecer sozinho.' },
  { valor: 'inteligencia-artificial', rotulo: 'Inteligência artificial', texto: 'Leitura, classificação ou redação repetitiva.' },
  { valor: 'tracking', rotulo: 'Tracking', texto: 'Medição, atribuição e eventos que chegam inteiros.' },
  { valor: 'infraestrutura', rotulo: 'Infraestrutura', texto: 'Domínio, e-mail, SSL, backup e monitoramento.' },
  { valor: 'outro', rotulo: 'Outro', texto: 'Descreva, e a LFF diz qual frente resolve.' },
] as const

const ETAPAS = ['Solucao', 'Empresa', 'Projeto', 'Investimento', 'Contato'] as const

type Campos = Record<string, string>

const inicial = {
  servico: '',
  empresa: '',
  segmento: '',
  siteAtual: '',
  descricao: '',
  objetivos: '',
  funcionalidades: '',
  orcamento: '',
  prazo: '',
  urgencia: '',
  nome: '',
  whatsapp: '',
  email: '',
  preferencia: 'whatsapp',
  privacidade: false,
  website: '',
}

export function BriefingForm({ whatsappHref }: { whatsappHref: string }) {
  const [etapa, setEtapa] = useState(0)
  const [valores, setValores] = useState<typeof inicial>(inicial)
  const [erros, setErros] = useState<Campos>({})
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [iniciado, setIniciado] = useState(false)

  const atribuicao = useMemo(() => (typeof window === 'undefined' ? null : capturarAtribuicao()), [])

  useEffect(() => {
    if (!iniciado) return
    track('briefing_start')
  }, [iniciado])

  function definir<K extends keyof typeof inicial>(campo: K, valor: (typeof inicial)[K]) {
    if (!iniciado) setIniciado(true)
    setValores((v) => ({ ...v, [campo]: valor }))
    setErros((e) => {
      if (!e[campo as string]) return e
      const copia = { ...e }
      delete copia[campo as string]
      return copia
    })
  }

  /** Validacao da etapa no cliente. O servidor valida tudo de novo. */
  function validarEtapa(indice: number): boolean {
    const novos: Campos = {}
    if (indice === 0 && !valores.servico) novos.servico = 'Escolha uma solução para continuar.'
    if (indice === 2) {
      if (valores.descricao.trim().length < 20) {
        novos.descricao = 'Conte um pouco mais: ao menos 20 caracteres.'
      }
    }
    if (indice === 4) {
      if (valores.nome.trim().length < 2) novos.nome = 'Informe o seu nome.'
      if ((valores.whatsapp.match(/\d/g) ?? []).length < 10) {
        novos.whatsapp = 'Informe o WhatsApp com DDD.'
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email)) novos.email = 'Informe um e-mail válido.'
      if (!valores.privacidade) novos.privacidade = 'É preciso concordar com a política de privacidade.'
    }
    setErros(novos)
    return Object.keys(novos).length === 0
  }

  function avancar() {
    if (!validarEtapa(etapa)) return
    track('briefing_step_complete', { etapa: etapa + 1, nome_etapa: ETAPAS[etapa] ?? '' })
    setEtapa((e) => Math.min(e + 1, ETAPAS.length - 1))
    window.scrollTo({ top: document.getElementById('briefing')?.offsetTop ?? 0, behavior: 'smooth' })
  }

  function voltar() {
    setErros({})
    setEtapa((e) => Math.max(e - 1, 0))
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault()
    if (!validarEtapa(4)) return

    setEnviando(true)
    setErroGeral(null)
    track('briefing_submit', { servico: valores.servico })

    try {
      const resposta = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...valores, ...(atribuicao ?? {}) }),
      })
      const dados: { ok: boolean; erro?: string; campos?: Campos; id?: string } = await resposta.json()

      if (!resposta.ok || !dados.ok) {
        if (dados.campos) setErros(dados.campos)
        setErroGeral(dados.erro ?? 'Não foi possível enviar agora.')
        return
      }

      track('lead_created', { servico: valores.servico })
      setEnviado(true)
      window.scrollTo({ top: document.getElementById('briefing')?.offsetTop ?? 0, behavior: 'smooth' })
    } catch {
      setErroGeral('Falha de conexão. Chame no WhatsApp que a conversa começa na hora.')
    } finally {
      setEnviando(false)
    }
  }

  if (enviado) {
    return (
      <div className="border border-brand-border bg-surface p-10 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-ink-on-brand">
          <Check size={26} aria-hidden="true" />
        </span>
        <h2 className="t-h2 mt-6">Briefing recebido.</h2>
        <p className="t-body text-ink-muted mt-4 mx-auto max-w-prose-lff">
          O registro está gravado. A LFF responde em até um dia útil pelo canal que você escolheu,
          com o recorte do projeto e os pontos que ainda precisam ser decididos.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href={whatsappHref} variant="secondary" icon={<MessageCircle size={16} aria-hidden="true" />}>
            Adiantar pelo WhatsApp
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate className="border border-border-subtle bg-surface">
      {/* Progresso */}
      <div className="border-b border-border-subtle p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="t-label text-brand-ink">
            Etapa {etapa + 1} de {ETAPAS.length}
          </p>
          <p className="t-label text-ink-faint">{ETAPAS[etapa]}</p>
        </div>
        <ol className="mt-5 flex gap-2" aria-label="Progresso do briefing">
          {ETAPAS.map((nome, i) => (
            <li
              key={nome}
              aria-current={i === etapa ? 'step' : undefined}
              className={cn(
                'h-1 flex-1 transition-colors duration-500 ease-lff',
                i <= etapa ? 'bg-brand' : 'bg-border-subtle',
              )}
            >
              <span className="sr-only">
                {nome}
                {i < etapa ? ' concluida' : i === etapa ? ' atual' : ''}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="p-6 md:p-10">
        {/* Armadilha para envio automatizado. Invisivel e fora da ordem de foco. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="website-hp">Não preencha este campo</label>
          <input
            id="website-hp"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={valores.website}
            onChange={(e) => definir('website', e.target.value)}
          />
        </div>

        {etapa === 0 ? (
          <fieldset>
            <legend className="t-h2 mb-3">Qual solução você procura?</legend>
            <p className="t-body-sm text-ink-muted mb-8">
              Se não souber, escolha a mais próxima. O recorte certo aparece na conversa.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SOLUCOES.map((opcao) => {
                const ativo = valores.servico === opcao.valor
                return (
                  <label
                    key={opcao.valor}
                    className={cn(
                      'cursor-pointer border p-5 transition-colors duration-200',
                      ativo
                        ? 'border-brand-border bg-brand-subtle'
                        : 'border-border-subtle hover:border-border-strong',
                    )}
                  >
                    <input
                      type="radio"
                      name="servico"
                      value={opcao.valor}
                      checked={ativo}
                      onChange={() => definir('servico', opcao.valor)}
                      className="sr-only"
                    />
                    <span className={cn('t-h5 block', ativo ? 'text-brand-ink' : 'text-ink')}>
                      {opcao.rotulo}
                    </span>
                    <span className="t-body-sm text-ink-muted mt-1 block">{opcao.texto}</span>
                  </label>
                )
              })}
            </div>
            {erros.servico ? (
              <p className="t-caption text-danger mt-4" role="alert">
                {erros.servico}
              </p>
            ) : null}
          </fieldset>
        ) : null}

        {etapa === 1 ? (
          <fieldset className="flex flex-col gap-6">
            <legend className="t-h2 mb-3">Sobre a sua empresa</legend>
            <Input
              label="Nome da empresa"
              value={valores.empresa}
              onChange={(e) => definir('empresa', e.target.value)}
              autoComplete="organization"
            />
            <Input
              label="Segmento"
              dica="Ex.: clínica odontológica, e-commerce de moda, indústria."
              value={valores.segmento}
              onChange={(e) => definir('segmento', e.target.value)}
            />
            <Input
              label="Website atual"
              type="url"
              inputMode="url"
              placeholder="https://"
              dica="Opcional. Se existir, ajuda a entender o ponto de partida."
              value={valores.siteAtual}
              onChange={(e) => definir('siteAtual', e.target.value)}
              erro={erros.siteAtual}
            />
          </fieldset>
        ) : null}

        {etapa === 2 ? (
          <fieldset className="flex flex-col gap-6">
            <legend className="t-h2 mb-3">Sobre o projeto</legend>
            <Textarea
              label="Qual problema precisa ser resolvido?"
              required
              rows={6}
              value={valores.descricao}
              onChange={(e) => definir('descricao', e.target.value)}
              erro={erros.descricao}
              dica="Escreva como você contaria para um colega. Detalhe ajuda mais do que formalidade."
            />
            <Textarea
              label="Objetivos"
              rows={4}
              value={valores.objetivos}
              onChange={(e) => definir('objetivos', e.target.value)}
              dica="O que precisa mudar depois que o projeto estiver no ar."
            />
            <Textarea
              label="Funcionalidades desejadas"
              rows={4}
              value={valores.funcionalidades}
              onChange={(e) => definir('funcionalidades', e.target.value)}
              dica="Opcional. Liste o que já sabe que precisa existir."
            />
          </fieldset>
        ) : null}

        {etapa === 3 ? (
          <fieldset className="flex flex-col gap-6">
            <legend className="t-h2 mb-3">Investimento e prazo</legend>
            <p className="t-body-sm text-ink-muted -mt-4">
              A LFF não trabalha com tabela. Estas respostas servem para recortar o escopo no
              tamanho certo, e são opcionais.
            </p>
            <Select
              label="Faixa de investimento"
              value={valores.orcamento}
              onChange={(e) => definir('orcamento', e.target.value)}
            >
              <option value="">Prefiro conversar antes</option>
              <option value="ate-5k">Até R$ 5.000</option>
              <option value="5k-15k">R$ 5.000 a R$ 15.000</option>
              <option value="15k-40k">R$ 15.000 a R$ 40.000</option>
              <option value="acima-40k">Acima de R$ 40.000</option>
              <option value="recorrente">Contrato mensal</option>
            </Select>
            <Select
              label="Prazo desejado"
              value={valores.prazo}
              onChange={(e) => definir('prazo', e.target.value)}
            >
              <option value="">Ainda não defini</option>
              <option value="ate-30-dias">Até 30 dias</option>
              <option value="1-3-meses">De 1 a 3 meses</option>
              <option value="3-6-meses">De 3 a 6 meses</option>
              <option value="sem-pressa">Sem data fechada</option>
            </Select>
            <Select
              label="Nível de urgência"
              value={valores.urgencia}
              onChange={(e) => definir('urgencia', e.target.value)}
            >
              <option value="">Não se aplica</option>
              <option value="explorando">Só explorando</option>
              <option value="planejando">Planejando para os próximos meses</option>
              <option value="decidido">Decidido, quero começar</option>
              <option value="urgente">Urgente, tem prazo externo</option>
            </Select>
          </fieldset>
        ) : null}

        {etapa === 4 ? (
          <fieldset className="flex flex-col gap-6">
            <legend className="t-h2 mb-3">Como a LFF fala com você</legend>
            <Input
              label="Nome"
              required
              autoComplete="name"
              value={valores.nome}
              onChange={(e) => definir('nome', e.target.value)}
              erro={erros.nome}
            />
            <Input
              label="WhatsApp"
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(35) 99999-9999"
              value={valores.whatsapp}
              onChange={(e) => definir('whatsapp', e.target.value)}
              erro={erros.whatsapp}
            />
            <Input
              label="E-mail"
              required
              type="email"
              inputMode="email"
              autoComplete="email"
              value={valores.email}
              onChange={(e) => definir('email', e.target.value)}
              erro={erros.email}
            />
            <Select
              label="Prefere ser contatado por"
              value={valores.preferencia}
              onChange={(e) => definir('preferencia', e.target.value)}
            >
              <option value="whatsapp">WhatsApp</option>
              <option value="email">E-mail</option>
              <option value="qualquer">Tanto faz</option>
            </Select>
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
          </fieldset>
        ) : null}

        {erroGeral ? (
          <Alert tone="danger" className="mt-8" titulo="Não deu para enviar">
            {erroGeral}{' '}
            <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
              Falar no WhatsApp
            </a>
            .
          </Alert>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-border-subtle p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <Button
          type="button"
          variant="ghost"
          onClick={voltar}
          disabled={etapa === 0}
          icon={<ArrowLeft size={16} aria-hidden="true" />}
        >
          Voltar
        </Button>

        {etapa < ETAPAS.length - 1 ? (
          <Button
            type="button"
            variant="primary"
            onClick={avancar}
            iconAfter={<ArrowRight size={16} aria-hidden="true" />}
          >
            Continuar
          </Button>
        ) : (
          <Button type="submit" variant="primary" loading={enviando} loadingLabel="Enviando...">
            Enviar briefing
          </Button>
        )}
      </div>
    </form>
  )
}
