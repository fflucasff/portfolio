import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false, follow: false },
}

export default function NaoEncontrada() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="t-label text-brand-ink mb-6">Erro 404</p>
      <h1 className="t-display-md max-w-[16ch]">Está página não existe.</h1>
      <p className="t-lead text-ink-muted mt-6 max-w-prose-lff">
        O endereço pode ter mudado, ou o conteúdo foi arquivado. Os caminhos abaixo continuam
        valendo.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="/" variant="primary">
          Voltar ao início
        </Button>
        <Button href="/projetos">Ver projetos</Button>
        <Button href="/contato" variant="ghost">
          Falar com a LFF
        </Button>
      </div>
    </section>
  )
}
