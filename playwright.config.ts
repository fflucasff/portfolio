import path from 'node:path'
import { defineConfig, devices } from '@playwright/test'

/**
 * Testes de ponta a ponta.
 *
 * Rodam contra o servidor de producao local (`npm run start`), porque e esse o
 * comportamento que vai para a Hostinger. O servidor precisa estar no ar:
 * `npm run build` e depois `npm run start`.
 *
 * Os testes do painel exigem banco configurado e as credenciais em
 * E2E_ADMIN_EMAIL e E2E_ADMIN_SENHA. Sem elas, o grupo e pulado.
 */
const ESTADO_ADMIN = path.join(process.cwd(), 'test-results', '.auth', 'admin.json')

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // Dois workers: o servidor local de producao e um processo so, e mais
  // paralelismo gera falha intermitente por carga, nao por defeito.
  workers: 2,
  reporter: [['list']],
  timeout: 45_000,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3000',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'desktop',
      testMatch: /site-publico\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      testMatch: /site-publico\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 812 } },
    },
    {
      name: 'painel',
      testMatch: /painel\.spec\.ts/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        storageState: ESTADO_ADMIN,
      },
    },
  ],
})
