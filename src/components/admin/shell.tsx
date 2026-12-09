'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  BarChart3,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Users,
  X,
} from 'lucide-react'
import { Simbolo } from '@/components/site/logo'
import { cn } from '@/lib/utils'

const itens = [
  { href: '/admin', rotulo: 'Dashboard', icone: LayoutDashboard },
  { href: '/admin/projetos', rotulo: 'Projetos', icone: FolderKanban },
  { href: '/admin/produtos', rotulo: 'Produtos', icone: Package },
  { href: '/admin/leads', rotulo: 'Leads', icone: Users },
  { href: '/admin/midia', rotulo: 'Mídia', icone: ImageIcon },
  { href: '/admin/indicadores', rotulo: 'Indicadores', icone: BarChart3 },
  { href: '/admin/configuracoes', rotulo: 'Configurações', icone: Settings },
]

export function AdminShell({
  usuario,
  sair,
  children,
}: {
  usuario: { nome: string; email: string }
  sair: () => Promise<void>
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [aberto, setAberto] = useState(false)

  const navegacao = (
    <nav aria-label="Navegação do painel" className="flex flex-col gap-1">
      {itens.map((item) => {
        const ativo = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
        const Icone = item.icone
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setAberto(false)}
            aria-current={ativo ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-sm px-3 py-2.5 t-body-sm transition-colors duration-200',
              ativo
                ? 'bg-brand-subtle text-brand-ink'
                : 'text-ink-muted hover:bg-surface-raised hover:text-ink',
            )}
          >
            <Icone size={17} aria-hidden="true" />
            {item.rotulo}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <div className="flex min-h-screen">
      {/* Barra lateral fixa no desktop */}
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-border-subtle bg-surface lg:flex">
        <div className="flex items-center gap-3 border-b border-border-subtle px-6 py-5">
          <Simbolo size={28} />
          <div>
            <p className="t-h6">LFF Industries</p>
            <p className="t-micro font-mono uppercase tracking-[0.14em] text-brand-ink">
              Control Panel
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">{navegacao}</div>

        <div className="border-t border-border-subtle p-4">
          <p className="t-body-sm truncate text-ink">{usuario.nome}</p>
          <p className="t-caption truncate text-ink-faint">{usuario.email}</p>
          <form action={sair} className="mt-4">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-sm border border-border px-3 py-2 t-body-sm text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
            >
              <LogOut size={15} aria-hidden="true" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barra superior no mobile */}
        <header className="flex items-center justify-between border-b border-border-subtle bg-surface px-5 py-3 lg:hidden">
          <span className="flex items-center gap-2">
            <Simbolo size={22} />
            <span className="t-h6">Control Panel</span>
          </span>
          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-expanded={aberto}
            aria-controls="menu-painel"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-ink"
          >
            {aberto ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </header>

        <div id="menu-painel" hidden={!aberto} className="border-b border-border-subtle bg-surface p-4 lg:hidden">
          {navegacao}
          <form action={sair} className="mt-4">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-sm border border-border px-3 py-2 t-body-sm text-ink-muted"
            >
              <LogOut size={15} aria-hidden="true" />
              Sair
            </button>
          </form>
        </div>

        <main className="min-w-0 flex-1 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  )
}
