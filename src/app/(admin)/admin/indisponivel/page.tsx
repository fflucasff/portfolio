import { redirect } from 'next/navigation'
import { Alert } from '@/components/ui/alert'
import { Simbolo } from '@/components/site/logo'
import { adminEnabled, hasDatabase } from '@/lib/env'

export const dynamic = 'force-dynamic'

/**
 * Painel sem configuracao.
 *
 * Em vez de uma tela quebrada ou de um painel que finge funcionar, esta pagina
 * diz exatamente o que falta no ambiente.
 */
export default function IndisponivelPage() {
  if (adminEnabled) redirect('/admin')

  const faltando = [
    !hasDatabase ? 'DATABASE_URL, com a conexão do MySQL' : null,
    !process.env.AUTH_SECRET ? 'AUTH_SECRET, o segredo de assinatura das sessões' : null,
  ].filter(Boolean) as string[]

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-[520px]">
        <Simbolo size={44} />
        <h1 className="t-h1 mt-6">Painel ainda não configurado</h1>
        <p className="t-body text-ink-muted mt-4">
          O site institucional está no ar lendo o conteúdo versionado no repositório. O painel
          administrativo precisa de banco de dados para funcionar.
        </p>

        <Alert tone="warning" className="mt-8" titulo="Falta no ambiente">
          <ul className="mt-2 flex flex-col gap-1">
            {faltando.map((item) => (
              <li key={item} className="font-mono text-[13px]">
                {item}
              </li>
            ))}
          </ul>
        </Alert>

        <p className="t-body-sm text-ink-muted mt-6">
          O passo a passo está em <span className="font-mono">DEPLOY_HOSTINGER.md</span>, no
          repositório.
        </p>
      </div>
    </div>
  )
}
