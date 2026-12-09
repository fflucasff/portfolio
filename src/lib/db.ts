import { PrismaClient } from '@prisma/client'
import { env, hasDatabase } from './env'

declare global {
  // eslint-disable-next-line no-var
  var __lffPrisma: PrismaClient | undefined
}

function createClient(): PrismaClient {
  return new PrismaClient({
    log: env.isProduction ? ['error'] : ['error', 'warn'],
  })
}

/**
 * Cliente Prisma, ou `null` quando `DATABASE_URL` nao esta configurada.
 *
 * Toda leitura publica trata `null` caindo no conteudo versionado. Toda
 * escrita trata `null` recusando a operacao com erro explicito.
 */
export const prisma: PrismaClient | null = hasDatabase
  ? (globalThis.__lffPrisma ?? createClient())
  : null

if (!env.isProduction && prisma) {
  globalThis.__lffPrisma = prisma
}

/** Usar quando a operacao nao faz sentido sem banco (escrita, painel). */
export function requireDb(): PrismaClient {
  if (!prisma) {
    throw new Error(
      'DATABASE_URL nao configurada. Esta operacao exige banco de dados. Veja DEPLOY_HOSTINGER.md.',
    )
  }
  return prisma
}

/** Verificacao de saude usada em /api/health. */
export async function databaseOk(): Promise<boolean> {
  if (!prisma) return false
  try {
    await prisma.$queryRaw`SELECT 1`
    return true
  } catch {
    return false
  }
}
