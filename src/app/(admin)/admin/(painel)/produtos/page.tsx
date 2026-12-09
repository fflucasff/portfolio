import Link from 'next/link'
import { Plus } from 'lucide-react'
import { PageHeader, Painel, TabelaVazia, Td, Th } from '@/components/admin/ui'
import { Alert } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import { PRODUCT_STAGE, type ProductStage } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function ProdutosPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string; excluido?: string }>
}) {
  await exigirAdmin()
  const db = requireDb()
  const { salvo, excluido } = await searchParams
  const produtos = await db.product.findMany({ orderBy: [{ ordem: 'asc' }, { nome: 'asc' }] })

  return (
    <>
      <PageHeader
        titulo="Produtos"
        texto="Produtos autorais do LFF Labs. Só publique com estágio verdadeiro."
        acao={
          <Button href="/admin/produtos/novo" variant="primary" icon={<Plus size={16} aria-hidden="true" />}>
            Novo produto
          </Button>
        }
      />

      {salvo ? <Alert tone="success" className="mb-6">Produto salvo.</Alert> : null}
      {excluido ? <Alert tone="success" className="mb-6">Produto excluído.</Alert> : null}

      <Painel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px]">
            <thead>
              <tr>
                <Th>Produto</Th>
                <Th>Estágio</Th>
                <Th>Publicado</Th>
                <Th>Ordem</Th>
              </tr>
            </thead>
            <tbody>
              {produtos.length === 0 ? (
                <TabelaVazia texto="Nenhum produto cadastrado." />
              ) : (
                produtos.map((produto) => (
                  <tr key={produto.id}>
                    <Td>
                      <Link
                        href={`/admin/produtos/${produto.slug}`}
                        className="text-ink hover:text-brand-ink"
                      >
                        {produto.nome}
                      </Link>
                      <span className="block t-caption text-ink-faint">{produto.tagline}</span>
                    </Td>
                    <Td className="text-ink-muted">
                      {PRODUCT_STAGE[produto.estagio as ProductStage] ?? produto.estagio}
                    </Td>
                    <Td>
                      <Badge tone={produto.publicado ? 'brand' : 'neutral'} dot>
                        {produto.publicado ? 'Publicado' : 'Rascunho'}
                      </Badge>
                    </Td>
                    <Td className="font-mono text-ink-muted">{produto.ordem}</Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Painel>
    </>
  )
}
