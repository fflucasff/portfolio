import Link from 'next/link'
import { Plus, Search } from 'lucide-react'
import { PageHeader, Painel, TabelaVazia, Td, Th } from '@/components/admin/ui'
import { AcoesProjeto } from '@/components/admin/acoes-projeto'
import { Alert } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { requireDb } from '@/lib/db'
import { exigirAdmin } from '@/lib/admin/sessao'
import { PROJECT_NATURE_SHORT, PROJECT_STATUS, type ProjectNature, type ProjectStatus } from '@/lib/types'
import { formatarData } from '@/lib/utils'

export const dynamic = 'force-dynamic'

type Busca = { q?: string; status?: string; salvo?: string; excluido?: string }

export default async function ProjetosAdminPage({
  searchParams,
}: {
  searchParams: Promise<Busca>
}) {
  await exigirAdmin()
  const db = requireDb()
  const { q = '', status = '', salvo, excluido } = await searchParams

  const termo = q.trim()
  const statusValido = ['rascunho', 'publicado', 'arquivado'].includes(status) ? status : undefined

  const projetos = await db.project.findMany({
    where: {
      ...(statusValido ? { status: statusValido as ProjectStatus } : {}),
      ...(termo
        ? {
            OR: [
              { nome: { contains: termo } },
              { slug: { contains: termo } },
              { segmento: { contains: termo } },
              { cliente: { contains: termo } },
            ],
          }
        : {}),
    },
    orderBy: [{ destaque: 'desc' }, { ordem: 'asc' }, { nome: 'asc' }],
  })

  return (
    <>
      <PageHeader
        titulo="Projetos"
        texto="Publicar aqui coloca o projeto no site, sem novo commit nem novo build."
        acao={
          <Button href="/admin/projetos/novo" variant="primary" icon={<Plus size={16} aria-hidden="true" />}>
            Novo projeto
          </Button>
        }
      />

      {salvo ? (
        <Alert tone="success" className="mb-6">
          Projeto salvo e publicado no site.
        </Alert>
      ) : null}
      {excluido ? (
        <Alert tone="success" className="mb-6">
          Projeto excluído.
        </Alert>
      ) : null}

      <form method="get" className="mb-6 flex flex-wrap items-end gap-4">
        <div className="flex min-w-[220px] flex-1 flex-col gap-2">
          <label htmlFor="q" className="t-label text-ink-muted">
            Buscar
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
            />
            <input
              id="q"
              name="q"
              defaultValue={termo}
              placeholder="Nome, slug, segmento ou cliente"
              className="h-[44px] w-full rounded-sm border border-border bg-surface-sunken pl-10 pr-4 text-ink placeholder:text-ink-faint"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="t-label text-ink-muted">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={statusValido ?? ''}
            className="h-[44px] rounded-sm border border-border bg-surface-sunken px-4 text-ink"
          >
            <option value="">Todos</option>
            {Object.entries(PROJECT_STATUS).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit">Filtrar</Button>
        {termo || statusValido ? (
          <Link href="/admin/projetos" className="t-body-sm text-ink-muted hover:text-ink">
            Limpar
          </Link>
        ) : null}
      </form>

      <Painel>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr>
                <Th>Projeto</Th>
                <Th>Natureza</Th>
                <Th>Status</Th>
                <Th>Ordem</Th>
                <Th>Publicado</Th>
                <Th>Ações</Th>
              </tr>
            </thead>
            <tbody>
              {projetos.length === 0 ? (
                <TabelaVazia texto="Nenhum projeto com esse filtro." />
              ) : (
                projetos.map((projeto) => (
                  <tr key={projeto.id}>
                    <Td>
                      <Link
                        href={`/admin/projetos/${projeto.slug}`}
                        className="t-body-sm text-ink hover:text-brand-ink"
                      >
                        {projeto.nome}
                      </Link>
                      <span className="block t-caption font-mono text-ink-faint">{projeto.slug}</span>
                      {projeto.destaque ? (
                        <span className="mt-1 inline-block t-micro text-brand-ink">Destaque</span>
                      ) : null}
                    </Td>
                    <Td className="text-ink-muted">
                      {PROJECT_NATURE_SHORT[projeto.natureza as ProjectNature]}
                    </Td>
                    <Td>
                      <Badge tone={projeto.status === 'publicado' ? 'brand' : 'neutral'} dot>
                        {PROJECT_STATUS[projeto.status as ProjectStatus]}
                      </Badge>
                    </Td>
                    <Td className="font-mono text-ink-muted">{projeto.ordem}</Td>
                    <Td className="text-ink-faint">{formatarData(projeto.publicadoEm)}</Td>
                    <Td>
                      <AcoesProjeto
                        slug={projeto.slug}
                        nome={projeto.nome}
                        status={projeto.status as ProjectStatus}
                        destaque={projeto.destaque}
                      />
                    </Td>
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
