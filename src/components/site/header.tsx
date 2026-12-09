'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MarcaLink } from './logo'
import { cn } from '@/lib/utils'

const navegacao = [
  { href: '/solucoes', rotulo: 'Solucoes' },
  { href: '/projetos', rotulo: 'Projetos' },
  { href: '/labs', rotulo: 'Labs' },
  { href: '/sobre', rotulo: 'Sobre' },
  { href: '/contato', rotulo: 'Contato' },
]

export function Header() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setAberto(false)
  }, [pathname])

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 16)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [aberto])

  return (
    <header
      className={cn(
        'sticky top-0 z-sticky border-b transition-colors duration-300 ease-lff',
        rolou || aberto
          ? 'border-border-subtle bg-surface-base/92 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="shell flex h-[76px] items-center justify-between gap-6">
        <MarcaLink className="shrink-0" />

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
          {navegacao.map((item) => {
            const ativo = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={ativo ? 'page' : undefined}
                className={cn(
                  't-body-sm font-medium transition-colors duration-200',
                  ativo ? 'text-ink' : 'text-ink-muted hover:text-ink',
                )}
              >
                {item.rotulo}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/iniciar-projeto" variant="primary" size="sm">
            Iniciar um projeto
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center border border-border rounded-sm text-ink"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((a) => !a)}
        >
          {aberto ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="menu-movel"
        hidden={!aberto}
        className="lg:hidden border-t border-border-subtle bg-surface-base"
      >
        <nav aria-label="Navegação principal" className="shell flex flex-col py-6">
          {navegacao.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="t-h4 border-b border-border-subtle py-4 text-ink"
            >
              {item.rotulo}
            </Link>
          ))}
          <Button href="/iniciar-projeto" variant="primary" className="mt-6" block>
            Iniciar um projeto
          </Button>
        </nav>
      </div>
    </header>
  )
}
