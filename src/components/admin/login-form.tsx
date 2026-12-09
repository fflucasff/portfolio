'use client'

import { useActionState } from 'react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/field'
import { entrar, type EstadoForm } from '@/lib/admin/actions'

const inicial: EstadoForm = { ok: false }

export function LoginForm() {
  const [estado, acao, pendente] = useActionState(entrar, inicial)

  return (
    <form action={acao} className="flex flex-col gap-6" noValidate>
      <Input
        label="E-mail"
        name="email"
        type="email"
        autoComplete="username"
        required
        erro={estado.campos?.email}
      />
      <Input
        label="Senha"
        name="senha"
        type="password"
        autoComplete="current-password"
        required
        erro={estado.campos?.senha}
      />

      {estado.erro ? <Alert tone="danger">{estado.erro}</Alert> : null}

      <Button type="submit" variant="primary" block loading={pendente}>
        Entrar
      </Button>
    </form>
  )
}
