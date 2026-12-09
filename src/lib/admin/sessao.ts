import 'server-only'
import { redirect } from 'next/navigation'
import { getSessionUser, type SessionUser } from '@/lib/auth'
import { adminEnabled } from '@/lib/env'

/**
 * Guarda de rota do painel.
 *
 * Toda pagina e toda acao administrativa chama isto no servidor. Nenhuma
 * decisao de autorizacao depende de middleware ou do cliente.
 */
export async function exigirAdmin(): Promise<SessionUser> {
  if (!adminEnabled) redirect('/admin/indisponivel')
  const user = await getSessionUser()
  if (!user) redirect('/admin/login')
  return user
}
