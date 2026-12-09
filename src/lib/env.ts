/**
 * Leitura central das variaveis de ambiente.
 *
 * Nada aqui lanca excecao na importacao: o site institucional precisa subir
 * mesmo sem banco configurado, caindo no conteudo versionado em `src/content`.
 * Quem exige segredo (autenticacao) valida no ponto de uso.
 */

function clean(value: string | undefined): string | undefined {
  const v = value?.trim()
  return v && v.length > 0 ? v : undefined
}

export const env = {
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? 'https://lffindustries.com',
  databaseUrl: clean(process.env.DATABASE_URL),
  authSecret: clean(process.env.AUTH_SECRET),
  sessionMinutes: Number(clean(process.env.AUTH_SESSION_MINUTES) ?? '480'),
  uploadsDir: clean(process.env.UPLOADS_DIR),
  gaId: clean(process.env.NEXT_PUBLIC_GA_ID),
  gtmId: clean(process.env.NEXT_PUBLIC_GTM_ID),
  isProduction: process.env.NODE_ENV === 'production',
}

/** O banco esta configurado? Decide entre leitura dinamica e conteudo versionado. */
export const hasDatabase = Boolean(env.databaseUrl)

/** O painel administrativo exige banco e segredo de sessao. */
export const adminEnabled = Boolean(env.databaseUrl && env.authSecret)
