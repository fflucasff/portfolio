/** Concatena classes ignorando valores falsos. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Converte texto livre em slug ASCII estavel. */
export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 110)
}

/** Data no padrao brasileiro, sem depender do fuso do servidor. */
export function formatarData(valor: Date | string | null | undefined): string {
  if (!valor) return '-'
  const d = typeof valor === 'string' ? new Date(valor) : valor
  if (Number.isNaN(d.getTime())) return '-'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo',
  }).format(d)
}

export function formatarDataHora(valor: Date | string | null | undefined): string {
  if (!valor) return '-'
  const d = typeof valor === 'string' ? new Date(valor) : valor
  if (Number.isNaN(d.getTime())) return '-'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(d)
}

/** Lista JSON vinda do banco, normalizada para array de strings. */
export function comoListaDeTexto(valor: unknown): string[] {
  if (Array.isArray(valor)) {
    return valor.filter((item): item is string => typeof item === 'string')
  }
  if (typeof valor === 'string' && valor.trim().length > 0) {
    try {
      const parsed: unknown = JSON.parse(valor)
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string')
      }
    } catch {
      return valor.split(',').map((s) => s.trim()).filter(Boolean)
    }
  }
  return []
}
