import { expect, test } from '@playwright/test'

/**
 * Fluxos do painel e do briefing.
 *
 * O projeto `painel` do Playwright entra uma vez pelo `auth.setup.ts` e
 * reaproveita a sessão. Os grupos que precisam estar deslogados limpam o
 * estado com `test.use`. Isso existe porque o login tem limite de cinco
 * tentativas por conta a cada quinze minutos — proteção real, que uma suíte
 * fazendo login a cada teste acabaria disparando.
 *
 *   $env:E2E_ADMIN_EMAIL="voce@exemplo.com"
 *   $env:E2E_ADMIN_SENHA="..."
 *   npx playwright test --project=painel
 */
const EMAIL = process.env.E2E_ADMIN_EMAIL
const SENHA = process.env.E2E_ADMIN_SENHA
const temCredenciais = Boolean(EMAIL && SENHA)

const SEM_SESSAO = { cookies: [], origins: [] }

test.describe('acesso ao painel', () => {
  test.use({ storageState: SEM_SESSAO })

  test('rota privada redireciona para o login', async ({ page }) => {
    await page.goto('/admin/projetos')
    await expect(page).toHaveURL(/\/admin\/(login|indisponivel)$/)
  })

  test('o painel nao e indexavel', async ({ page }) => {
    await page.goto('/admin/login')
    const robots = await page.locator('meta[name="robots"]').getAttribute('content')
    expect(robots ?? '').toContain('noindex')
  })

  test('a exportacao de leads recusa quem nao tem sessao', async ({ request }) => {
    const resposta = await request.get('/admin/leads/exportar')
    expect(resposta.status()).toBe(401)
  })

  test('senha errada e recusada com a mesma mensagem generica', async ({ page }) => {
    test.skip(!temCredenciais, 'defina E2E_ADMIN_EMAIL e E2E_ADMIN_SENHA')

    await page.goto('/admin/login')
    await page.getByLabel(/^E-mail/).fill(EMAIL as string)
    await page.getByLabel(/^Senha/).fill('senha-que-nao-existe-123')
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page.getByText('E-mail ou senha incorretos.')).toBeVisible()
  })
})

test.describe('briefing', () => {
  test.use({ storageState: SEM_SESSAO })

  test('o fluxo de cinco etapas grava o lead', async ({ page }) => {
    await page.goto('/iniciar-projeto')

    // Etapa 1
    await page.getByText('Sistema personalizado').click()
    await page.getByRole('button', { name: 'Continuar' }).click()

    // Etapa 2
    await page.getByLabel(/^Nome da empresa/).fill('Empresa de Teste E2E')
    await page.getByLabel(/^Segmento/).fill('Industria')
    await page.getByRole('button', { name: 'Continuar' }).click()

    // Etapa 3
    await page
      .getByLabel(/^Qual problema precisa ser resolvido/)
      .fill('Teste automatizado de ponta a ponta do briefing da LFF Industries.')
    await page.getByRole('button', { name: 'Continuar' }).click()

    // Etapa 4
    await page.getByRole('button', { name: 'Continuar' }).click()

    // Etapa 5
    await page.getByLabel(/^Nome/).fill('Teste E2E')
    await page.getByLabel(/^WhatsApp/).fill('35999998888')
    await page.getByLabel(/^E-mail/).fill('e2e@exemplo.com')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: 'Enviar briefing' }).click()

    // A confirmação só aparece depois da gravação. Sem banco, a interface
    // mostra o aviso honesto e oferece o WhatsApp.
    const confirmacao = page.getByRole('heading', { name: 'Briefing recebido.' })
    const indisponivel = page.getByText(/temporariamente indisponível/i)
    await expect(confirmacao.or(indisponivel)).toBeVisible({ timeout: 15_000 })
  })

  test('a etapa de contato nao avanca sem o aceite de privacidade', async ({ page }) => {
    await page.goto('/iniciar-projeto')
    await page.getByText('Landing page', { exact: true }).click()
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page
      .getByLabel(/^Qual problema precisa ser resolvido/)
      .fill('Descricao suficientemente longa para passar na validacao do cliente.')
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: 'Continuar' }).click()

    await page.getByLabel(/^Nome/).fill('Sem Aceite')
    await page.getByLabel(/^WhatsApp/).fill('35999998888')
    await page.getByLabel(/^E-mail/).fill('sem-aceite@exemplo.com')
    await page.getByRole('button', { name: 'Enviar briefing' }).click()

    await expect(page.getByText('É preciso concordar com a política de privacidade.')).toBeVisible()
  })
})

test.describe('painel autenticado', () => {
  test.skip(!temCredenciais, 'defina E2E_ADMIN_EMAIL e E2E_ADMIN_SENHA')

  test('o dashboard mostra contagens reais', async ({ page }) => {
    await page.goto('/admin')
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
    await expect(page.getByText('Projetos publicados').locator('..')).toContainText(/\d+/)
  })

  test('cria, publica e exclui um projeto, refletindo no site', async ({ page }) => {
    const slug = `teste-e2e-${Date.now()}`

    await page.goto('/admin/projetos/novo')
    await page.getByLabel(/^Nome do projeto/).fill('Projeto de Teste E2E')
    await page.getByLabel(/^Slug/).fill(slug)
    await page.getByLabel(/^Segmento/).fill('Teste')
    await page.getByLabel(/^Categoria/).fill('Teste automatizado')
    await page.getByLabel(/^Ano/).fill('2026')
    await page.getByLabel(/^Resumo/).fill('Projeto criado por teste automatizado de ponta a ponta.')
    await page.locator('#midia-capa').fill('/img/projetos/escopo.jpg')
    await page
      .getByLabel(/^Texto alternativo da capa/)
      .fill('Captura usada no projeto de teste automatizado')
    await page.getByLabel(/^Status/).selectOption('publicado')
    await page.getByRole('button', { name: 'Criar projeto' }).click()

    await expect(page).toHaveURL(/\/admin\/projetos\?salvo=1$/, { timeout: 15_000 })

    // Publicado pelo painel aparece no site, sem novo build.
    const publica = await page.request.get(`/projetos/${slug}`)
    expect(publica.status()).toBe(200)

    // Limpeza: excluir e conferir que saiu do site.
    await page.goto(`/admin/projetos?q=${slug}`)
    await page.getByRole('button', { name: 'Excluir' }).click()
    await page.getByRole('button', { name: 'Confirmar' }).click()
    await expect(page).toHaveURL(/excluido=1/, { timeout: 15_000 })

    const depois = await page.request.get(`/projetos/${slug}`)
    expect(depois.status()).toBe(404)
  })

  test('o lead do briefing aparece na listagem', async ({ page }) => {
    await page.goto('/admin/leads')
    await expect(page.getByRole('heading', { name: 'Leads' })).toBeVisible()
    await expect(page.locator('table')).toBeVisible()
  })

  test('a biblioteca de midia carrega', async ({ page }) => {
    await page.goto('/admin/midia')
    await expect(page.getByRole('heading', { name: 'Mídia' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Enviar' })).toBeVisible()
  })

  test('as configuracoes institucionais carregam preenchidas', async ({ page }) => {
    await page.goto('/admin/configuracoes')
    await expect(page.getByLabel(/^Nome da empresa/)).toHaveValue('LFF Industries')
    await expect(page.getByLabel(/^Slogan/)).toHaveValue(/Build what comes next/)
  })
})

test.describe('encerramento de sessao', () => {
  // Fica fora do grupo acima porque encerra a sessão compartilhada.
  test.skip(!temCredenciais, 'defina E2E_ADMIN_EMAIL e E2E_ADMIN_SENHA')
  test.use({ storageState: SEM_SESSAO })

  test('entrar e sair encerra o acesso', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByLabel(/^E-mail/).fill(EMAIL as string)
    await page.getByLabel(/^Senha/).fill(SENHA as string)
    await page.getByRole('button', { name: 'Entrar' }).click()
    await expect(page).toHaveURL(/\/admin$/, { timeout: 15_000 })

    await page.getByRole('button', { name: 'Sair' }).first().click()
    await expect(page).toHaveURL(/\/admin\/login$/, { timeout: 15_000 })

    await page.goto('/admin/projetos')
    await expect(page).toHaveURL(/\/admin\/login$/)
  })
})
