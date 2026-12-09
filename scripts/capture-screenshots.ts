/**
 * Captura local de telas de projeto.
 *
 * Roda na sua máquina, não no servidor: hospedagem compartilhada normalmente
 * não tem as bibliotecas do Chromium, e captura por URL no backend exigiria
 * proteção contra SSRF que não vale a pena manter para um uso ocasional.
 *
 * Uso:
 *   npm run shots -- --url "https://exemplo.com" --slug meu-projeto
 *   npm run shots -- --url "https://exemplo.com" --slug meu-projeto --completa
 *
 * As imagens vão para public/img/projetos/ e podem ser escolhidas no painel,
 * no campo de capa, ou enviadas pela biblioteca de mídia.
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium, devices } from '@playwright/test'

type Medida = { nome: string; largura: number; altura: number; movel?: boolean }

const MEDIDAS: Medida[] = [
  { nome: 'desktop', largura: 1440, altura: 900 },
  { nome: 'tablet', largura: 768, altura: 1024 },
  { nome: 'mobile', largura: 390, altura: 844, movel: true },
]

const SAIDA = path.join(process.cwd(), 'public', 'img', 'projetos')

function argumento(nome: string): string | undefined {
  const i = process.argv.indexOf(`--${nome}`)
  return i === -1 ? undefined : process.argv[i + 1]
}

function temSinalizador(nome: string): boolean {
  return process.argv.includes(`--${nome}`)
}

/** Recusa endereço que não seja http(s) público, por hábito, não por exigência. */
function urlValida(valor: string): URL {
  const url = new URL(valor)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Use um endereço http ou https.')
  }
  return url
}

async function main() {
  const alvo = argumento('url')
  const slug = argumento('slug')

  if (!alvo || !slug) {
    console.error('Uso: npm run shots -- --url "https://exemplo.com" --slug meu-projeto')
    process.exitCode = 1
    return
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    console.error('O slug aceita apenas letras minúsculas, números e hífens.')
    process.exitCode = 1
    return
  }

  const url = urlValida(alvo)
  const completa = temSinalizador('completa')

  await mkdir(SAIDA, { recursive: true })
  const navegador = await chromium.launch()

  try {
    for (const medida of MEDIDAS) {
      const contexto = await navegador.newContext({
        ...(medida.movel ? devices['iPhone 13'] : {}),
        viewport: { width: medida.largura, height: medida.altura },
        deviceScaleFactor: 2,
        locale: 'pt-BR',
      })
      const page = await contexto.newPage()

      await page.goto(url.toString(), { waitUntil: 'networkidle', timeout: 60_000 })

      // Dá tempo para fonte e animação de entrada assentarem.
      await page.waitForTimeout(1200)

      // Desliga animação, para a captura não pegar um quadro no meio.
      await page.addStyleTag({
        content: '*,*::before,*::after{animation:none !important;transition:none !important}',
      })

      const arquivo = path.join(SAIDA, `${slug}-${medida.nome}.png`)
      await page.screenshot({ path: arquivo, fullPage: completa })
      console.log(`${medida.nome.padEnd(8)} ${medida.largura}x${medida.altura} -> ${arquivo}`)

      await contexto.close()
    }
  } finally {
    await navegador.close()
  }

  console.log('')
  console.log('Pronto. Escolha a imagem no painel, no campo de capa do projeto,')
  console.log('ou envie pela biblioteca de mídia em /admin/midia.')
}

main().catch((erro) => {
  console.error('Falhou:', erro instanceof Error ? erro.message : erro)
  process.exitCode = 1
})
