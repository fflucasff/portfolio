import { NextResponse } from 'next/server'
import { databaseOk } from '@/lib/db'
import { hasDatabase } from '@/lib/env'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Verificacao de saude.
 *
 * Nao expoe versao, caminho, credencial nem detalhe de erro: apenas se a
 * aplicacao responde e se o banco esta alcancavel.
 */
export async function GET() {
  const banco = hasDatabase ? await databaseOk() : null
  const saudavel = hasDatabase ? banco === true : true

  return NextResponse.json(
    {
      status: saudavel ? 'ok' : 'degradado',
      banco: hasDatabase ? (banco ? 'ok' : 'indisponivel') : 'nao-configurado',
      horario: new Date().toISOString(),
    },
    { status: saudavel ? 200 : 503, headers: { 'Cache-Control': 'no-store' } },
  )
}
