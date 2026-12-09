import { NextResponse } from 'next/server'
import { exportarLeadsCsv } from '@/lib/admin/actions'
import { getSessionUser } from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Download do CSV de leads. Exige sessao administrativa valida. */
export async function GET() {
  const user = await getSessionUser()
  if (!user) {
    return new NextResponse('Nao autorizado', { status: 401 })
  }

  const csv = await exportarLeadsCsv()
  const data = new Date().toISOString().slice(0, 10)

  return new NextResponse('\uFEFF' + csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="leads-lff-${data}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
