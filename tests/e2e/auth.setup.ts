import path from 'node:path'
import { expect, test as setup } from '@playwright/test'

/**
 * Login unico para os testes do painel.
 *
 * O login tem limite de 5 tentativas por conta a cada 15 minutos, o que e
 * proposital. Entrar uma vez e reaproveitar a sessao evita que a propria
 * suite seja barrada por essa protecao.
 */
export const ESTADO_ADMIN = path.join(process.cwd(), 'test-results', '.auth', 'admin.json')

setup('autentica no painel', async ({ page }) => {
  const email = process.env.E2E_ADMIN_EMAIL
  const senha = process.env.E2E_ADMIN_SENHA
  setup.skip(!email || !senha, 'defina E2E_ADMIN_EMAIL e E2E_ADMIN_SENHA')

  await page.goto('/admin/login')
  await page.getByLabel(/^E-mail/).fill(email as string)
  await page.getByLabel(/^Senha/).fill(senha as string)
  await page.getByRole('button', { name: 'Entrar' }).click()

  await expect(page).toHaveURL(/\/admin$/, { timeout: 15_000 })
  await page.context().storageState({ path: ESTADO_ADMIN })
})
