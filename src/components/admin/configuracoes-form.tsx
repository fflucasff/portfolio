'use client'

import { useActionState } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input, Textarea } from '@/components/ui/field'
import { salvarConfiguracoes, type EstadoForm } from '@/lib/admin/actions'
import type { SiteSettings } from '@/lib/types'

const inicial: EstadoForm = { ok: false }

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="border border-border-subtle bg-surface">
      <div className="border-b border-border-subtle px-6 py-4">
        <h2 className="t-h4">{titulo}</h2>
      </div>
      <div className="flex flex-col gap-6 p-6">{children}</div>
    </section>
  )
}

export function ConfiguracoesForm({ settings }: { settings: SiteSettings }) {
  const [estado, acao, pendente] = useActionState(salvarConfiguracoes, inicial)
  const e = estado.campos ?? {}

  return (
    <form action={acao} className="flex max-w-[840px] flex-col gap-6" noValidate>
      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}
      {estado.ok && estado.mensagem ? <Alert tone="success">{estado.mensagem}</Alert> : null}

      <Secao titulo="Identidade">
        <div className="grid gap-6 md:grid-cols-2">
          <Input label="Nome da empresa" name="empresaNome" required defaultValue={settings.empresaNome} erro={e.empresaNome} />
          <Input label="Ano de fundação" name="fundadaEm" required defaultValue={settings.fundadaEm} erro={e.fundadaEm} />
        </div>
        <Input label="Slogan" name="slogan" required defaultValue={settings.slogan} erro={e.slogan} />
        <Input label="Assinatura" name="assinatura" required defaultValue={settings.assinatura} erro={e.assinatura} />
        <Textarea
          label="Descrição institucional"
          name="descricao"
          rows={3}
          required
          defaultValue={settings.descricao}
          erro={e.descricao}
        />
      </Secao>

      <Secao titulo="Contato">
        <div className="grid gap-6 md:grid-cols-2">
          <Input label="E-mail" name="email" type="email" required defaultValue={settings.email} erro={e.email} />
          <Input
            label="WhatsApp"
            name="whatsapp"
            required
            defaultValue={settings.whatsapp}
            erro={e.whatsapp}
            dica="Só dígitos, com código do país. Ex.: 5535999999999"
          />
        </div>
        <Textarea
          label="Mensagem inicial do WhatsApp"
          name="whatsappTexto"
          rows={2}
          required
          defaultValue={settings.whatsappTexto}
          erro={e.whatsappTexto}
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Input label="Cidade" name="cidade" required defaultValue={settings.cidade} erro={e.cidade} />
          <Input label="Estado" name="estado" required maxLength={2} defaultValue={settings.estado} erro={e.estado} />
          <Input label="País" name="pais" required maxLength={2} defaultValue={settings.pais} erro={e.pais} />
        </div>
      </Secao>

      <Secao titulo="Redes">
        <div className="grid gap-6 md:grid-cols-3">
          <Input label="GitHub" name="github" type="url" defaultValue={settings.github} erro={e.github} />
          <Input label="LinkedIn" name="linkedin" type="url" defaultValue={settings.linkedin} erro={e.linkedin} />
          <Input label="Instagram" name="instagram" type="url" defaultValue={settings.instagram ?? ''} erro={e.instagram} />
        </div>
      </Secao>

      <Secao titulo="SEO">
        <Input label="Title padrão" name="seoTitle" required defaultValue={settings.seoTitle} erro={e.seoTitle} />
        <Textarea
          label="Meta description padrão"
          name="seoDescription"
          rows={2}
          required
          defaultValue={settings.seoDescription}
          erro={e.seoDescription}
          dica="Entre 50 e 300 caracteres."
        />
      </Secao>

      <div className="flex items-center gap-4 border-t border-border-subtle pt-6">
        <Button type="submit" variant="primary" loading={pendente} loadingLabel="Salvando...">
          Salvar e publicar
        </Button>
        <p className="t-caption text-ink-faint">
          Chaves e segredos não são editáveis por aqui: ficam só nas variáveis de ambiente.
        </p>
      </div>
    </form>
  )
}
