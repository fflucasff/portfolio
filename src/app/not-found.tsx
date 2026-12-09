import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false, follow: false },
}

/**
 * 404 global.
 *
 * Fica na raiz, e nao dentro do grupo (site), porque uma URL que nao casa com
 * nenhuma rota nao entra em grupo nenhum. Por isso o cabecalho e o rodape sao
 * montados aqui: o layout da raiz so tem o documento.
 */
export default function NaoEncontrada() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <section className="shell flex min-h-[70vh] flex-col justify-center py-24">
          <p className="t-label text-brand-ink mb-6">Erro 404</p>
          <h1 className="t-display-md max-w-[16ch]">Esta página não existe.</h1>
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
      </main>
      <Footer />
    </>
  )
}
