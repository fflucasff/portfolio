import { AdminShell } from '@/components/admin/shell'
import { sair } from '@/lib/admin/actions'
import { exigirAdmin } from '@/lib/admin/sessao'

export const dynamic = 'force-dynamic'

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  // Guarda no servidor. Cada acao verifica de novo: o layout nao e a autorizacao.
  const usuario = await exigirAdmin()

  return (
    <AdminShell usuario={{ nome: usuario.nome, email: usuario.email }} sair={sair}>
      {children}
    </AdminShell>
  )
}
