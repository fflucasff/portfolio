/**
 * Confere as larguras exigidas no briefing: 375, 390, 768, 1024, 1440 e 1920.
 * Para cada rota e cada largura: rolagem horizontal, erro de console e
 * imagem quebrada.
 */
import { chromium } from '@playwright/test'

const BASE = process.env.BASE ?? 'http://localhost:3000'
const LARGURAS = [375, 390, 768, 1024, 1440, 1920]
const ROTAS = [
  '/',
  '/sobre',
  '/solucoes',
  '/solucoes/tracking-e-dados',
  '/projetos',
  '/projetos/lais-junqueira',
  '/labs',
  '/contato',
  '/iniciar-projeto',
  '/links',
  '/privacidade',
  '/rota-inexistente',
]

const navegador = await chromium.launch()
const problemas = []

for (const largura of LARGURAS) {
  const contexto = await navegador.newContext({
    viewport: { width: largura, height: 900 },
    locale: 'pt-BR',
  })
  const page = await contexto.newPage()

  for (const rota of ROTAS) {
    const erros = []
    page.removeAllListeners('console')
    page.removeAllListeners('pageerror')
    page.on('console', (m) => {
      if (m.type() === 'error') erros.push(m.text())
    })
    page.on('pageerror', (e) => erros.push(e.message))

    await page.goto(BASE + rota, { waitUntil: 'networkidle' })

    const estado = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      cliente: document.documentElement.clientWidth,
      quebradas: Array.from(document.images)
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.currentSrc || i.src),
      semAlt: Array.from(document.images).filter((i) => i.getAttribute('alt') === null).length,
    }))

    if (estado.scroll > estado.cliente + 1) {
      problemas.push(`${largura}px ${rota}: rolagem horizontal (${estado.scroll} > ${estado.cliente})`)
    }
    if (estado.quebradas.length > 0) {
      problemas.push(`${largura}px ${rota}: imagem quebrada ${estado.quebradas.join(', ')}`)
    }
    if (estado.semAlt > 0) {
      problemas.push(`${largura}px ${rota}: ${estado.semAlt} imagem(ns) sem alt`)
    }
    // A rota inexistente e proposital: o 404 dela nao e defeito.
    const esperado404 = rota === '/rota-inexistente'
    const relevantes = erros.filter(
      (e) => !e.includes('favicon') && !(esperado404 && e.includes('404')),
    )
    if (relevantes.length > 0) {
      problemas.push(`${largura}px ${rota}: console ${relevantes.join(' | ')}`)
    }
  }

  await contexto.close()
  console.log(`conferido: ${largura}px`)
}

await navegador.close()

if (problemas.length === 0) {
  console.log('\nOK: nenhuma rolagem horizontal, imagem quebrada ou erro de console.')
} else {
  console.log(`\n${problemas.length} problema(s):`)
  for (const p of problemas) console.log(' -', p)
  process.exitCode = 1
}
