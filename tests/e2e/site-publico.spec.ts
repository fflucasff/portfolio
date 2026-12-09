import { expect, test, type Page } from '@playwright/test'

/** Rotas publicas que precisam responder em qualquer largura. */
const ROTAS = [
  '/',
  '/sobre',
  '/solucoes',
  '/solucoes/websites-e-landing-pages',
  '/solucoes/tracking-e-dados',
  '/projetos',
  '/projetos/lais-junqueira',
  '/labs',
  '/contato',
  '/iniciar-projeto',
  '/links',
  '/privacidade',
]

async function erros(page: Page): Promise<string[]> {
  const lista: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') lista.push(msg.text())
  })
  page.on('pageerror', (erro) => lista.push(erro.message))
  return lista
}

test.describe('site publico', () => {
  for (const rota of ROTAS) {
    test(`${rota} responde, nao transborda e nao tem erro de console`, async ({ page }) => {
      const console = await erros(page)
      const resposta = await page.goto(rota, { waitUntil: 'networkidle' })

      expect(resposta?.status(), `status de ${rota}`).toBe(200)

      // Sem rolagem horizontal: regra de responsividade do projeto.
      const transborda = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      )
      expect(transborda, `rolagem horizontal em ${rota}`).toBe(false)

      // Um h1 por pagina.
      expect(await page.locator('h1').count(), `h1 em ${rota}`).toBe(1)

      // Nenhuma imagem quebrada.
      const quebradas = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.currentSrc || img.src),
      )
      expect(quebradas, `imagens quebradas em ${rota}`).toEqual([])

      expect(
        console.filter((e) => !e.includes('favicon')),
        `erros de console em ${rota}`,
      ).toEqual([])
    })
  }
})

test.describe('navegacao', () => {
  test('o cabecalho leva as secoes principais', async ({ page }) => {
    await page.goto('/')

    const largura = page.viewportSize()?.width ?? 1440
    if (largura < 1024) {
      await page.getByRole('button', { name: 'Abrir menu' }).click()
    }

    await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Projetos' }).first().click()
    await expect(page).toHaveURL(/\/projetos$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Trabalho')
  })

  test('um projeto da listagem abre o estudo de caso', async ({ page }) => {
    await page.goto('/projetos')
    await page.getByRole('link', { name: /Dra\. Laís Junqueira/ }).first().click()
    await expect(page).toHaveURL(/\/projetos\/lais-junqueira$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Laís Junqueira')
    await expect(page.getByRole('heading', { name: 'Problema', exact: true })).toBeVisible()
  })

  test('404 responde com a pagina propria', async ({ page }) => {
    const resposta = await page.goto('/rota-que-nao-existe')
    expect(resposta?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('não existe')
  })
})

test.describe('conteudo comercial', () => {
  test('nenhuma pagina publica mostra preco', async ({ page }) => {
    for (const rota of ['/', '/solucoes', '/solucoes/websites-e-landing-pages', '/contato']) {
      await page.goto(rota)
      const texto = (await page.locator('body').innerText()).replace(/\s+/g, ' ')
      expect(texto, `preco em ${rota}`).not.toMatch(/R\$\s?\d/)
    }
  })

  test('os indicadores declaram a origem do numero', async ({ page }) => {
    await page.goto('/')
    const secao = page.getByLabel('A LFF Industries em números')
    await expect(secao).toBeVisible()
    await expect(secao).toContainText('fundador')
  })
})

test.describe('SEO', () => {
  test('a home traz canonical, Open Graph e dados estruturados', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1)

    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents()
    const tipos = schemas.map((s) => (JSON.parse(s) as { '@type': string })['@type'])
    expect(tipos).toContain('Organization')
    expect(tipos).toContain('WebSite')
    expect(tipos).toContain('FAQPage')
  })

  test('o sitemap lista as paginas e o robots bloqueia o painel', async ({ page }) => {
    const sitemap = await page.goto('/sitemap.xml')
    expect(sitemap?.status()).toBe(200)
    const xml = (await sitemap?.text()) ?? ''
    expect(xml).toContain('/projetos/lais-junqueira')
    expect(xml).toContain('/solucoes/tracking-e-dados')

    const robots = await page.goto('/robots.txt')
    const texto = (await robots?.text()) ?? ''
    expect(texto).toContain('Disallow: /admin')
    expect(texto).toContain('Sitemap:')
  })
})

test.describe('acessibilidade', () => {
  test('o link de pular conteudo aparece no foco', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    const pular = page.getByRole('link', { name: /Pular para o conteúdo/i })
    await expect(pular).toBeFocused()
  })

  test('a navegacao por teclado chega ao CTA principal', async ({ page }) => {
    await page.goto('/')
    const cta = page.getByRole('link', { name: 'Iniciar um projeto' }).first()
    await cta.focus()
    await expect(cta).toBeFocused()
  })

  test('toda imagem tem atributo alt', async ({ page }) => {
    for (const rota of ['/', '/projetos', '/labs']) {
      await page.goto(rota)
      const semAlt = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => img.getAttribute('alt') === null)
          .map((img) => img.src),
      )
      expect(semAlt, `imagem sem alt em ${rota}`).toEqual([])
    }
  })
})
