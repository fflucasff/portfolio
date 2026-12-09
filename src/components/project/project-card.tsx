import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PROJECT_NATURE_SHORT } from '@/lib/types'
import type { Project } from '@/lib/types'
import { cn } from '@/lib/utils'
import { ProjectShowcase } from './showcase'

export function ProjectCard({
  projeto,
  prioridade = false,
  destaque = false,
  className,
}: {
  projeto: Project
  prioridade?: boolean
  destaque?: boolean
  className?: string
}) {
  return (
    <article className={cn('group flex flex-col', className ?? '')}>
      <Link
        href={`/projetos/${projeto.slug}`}
        className="block overflow-hidden rounded-lg"
        data-track="project_view"
        data-track-projeto={projeto.slug}
      >
        <ProjectShowcase
          projeto={projeto}
          prioridade={prioridade}
          className="transition-transform duration-700 ease-lff group-hover:scale-[1.012]"
        />
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Badge tone={projeto.natureza === 'comercial' ? 'brand' : 'neutral'}>
          {PROJECT_NATURE_SHORT[projeto.natureza]}
        </Badge>
        <span className="t-caption font-mono text-ink-faint">
          {projeto.segmento} &middot; {projeto.ano}
        </span>
      </div>

      <h3 className={cn('mt-3', destaque ? 't-h2' : 't-h3')}>
        <Link
          href={`/projetos/${projeto.slug}`}
          className="inline-flex items-start gap-2 hover:text-brand-ink transition-colors"
        >
          {projeto.nome}
          <ArrowUpRight
            size={destaque ? 22 : 18}
            className="mt-1 shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </Link>
      </h3>

      <p className={cn('mt-3 text-ink-muted max-w-prose-lff', destaque ? 't-lead' : 't-body-sm')}>
        {projeto.resumo}
      </p>
    </article>
  )
}
