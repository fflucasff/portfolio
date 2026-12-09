import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/admin/login-form'
import { Simbolo } from '@/components/site/logo'
import { getSessionUser } from '@/lib/auth'
import { adminEnabled } from '@/lib/env'

export const dynamic = 'force-dynamic'

export default async function LoginPage() {
  if (!adminEnabled) redirect('/admin/indisponivel')
  const user = await getSessionUser()
  if (user) redirect('/admin')

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-16">
      <div className="absolute inset-0 grid-tecnico opacity-40" aria-hidden="true" />
      <div className="relative w-full max-w-[420px]">
        <div className="mb-10 flex flex-col items-center text-center">
          <Simbolo size={48} />
          <h1 className="t-h2 mt-5">LFF Industries</h1>
          <p className="t-label text-brand-ink mt-2">Control Panel</p>
        </div>

        <div className="border border-border-subtle bg-surface p-8">
          <LoginForm />
        </div>

        <p className="t-caption text-ink-faint mt-6 text-center">
          Acesso restrito. Não existe cadastro público de administrador.
        </p>
      </div>
    </div>
  )
}
