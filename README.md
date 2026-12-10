# LFF Industries

Website institucional, portfólio e plataforma de conteúdo da LFF Industries.

**Engineering. Technology. Innovation.** — Build what comes next.

---

## O que é

Um site que é cinco coisas ao mesmo tempo:

1. Site institucional da empresa.
2. Portfólio interativo, com estudo de caso por projeto.
3. Canal de aquisição, com briefing em cinco etapas que grava o lead.
4. Vitrine dos produtos autorais (LFF Labs).
5. Demonstração da capacidade técnica da própria empresa.

O fundador publica projeto, produto, indicador e texto institucional pelo
painel em `/admin`, sem tocar em código e sem novo deploy.

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 15, App Router |
| Linguagem | TypeScript estrito |
| Estilo | Tailwind CSS 3, gerado a partir dos tokens do Design System 2.0 |
| Banco | MySQL 8 com Prisma |
| Validação | Zod |
| Ícones | Lucide |
| Testes | Vitest e Playwright |
| Hospedagem | Hostinger, aplicação Node.js |

## Rodar localmente

Para desenvolvimento e testes, use Node.js 22.12+ ou Node.js 20.19+ na
série 20. Para usar o painel, configure também um MySQL acessível.

```powershell
npm install
```

```powershell
Copy-Item .env.example .env
```

Preencha o `.env`. Para ver só o site institucional, deixe `DATABASE_URL`
vazia: ele sobe lendo o conteúdo versionado em `src/content`.

Para o painel, gere o segredo de sessão:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Com banco configurado, prepare o schema e o conteúdo:

```powershell
npm run db:migrate:dev
```

```powershell
npm run db:seed
```

```powershell
npm run db:admin -- --email "voce@exemplo.com" --nome "Seu Nome"
```

O último comando imprime a senha **uma única vez**.

Suba o servidor:

```powershell
npm run dev
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | `prisma generate` e build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sem emitir |
| `npm test` | Testes unitários (Vitest) |
| `npm run test:e2e` | Testes de ponta a ponta (Playwright) |
| `npm run db:migrate` | `prisma migrate deploy` — use em produção |
| `npm run db:migrate:dev` | `prisma migrate dev` — só local |
| `npm run db:seed` | Insere apenas conteúdo inicial ausente. Com `-- --check`, consulta contagens |
| `npm run db:admin` | Cria ou atualiza um administrador. Com `--create-only`, preserva contas existentes |
| `npm run shots` | Captura telas de um projeto em três larguras |
| `npm run check:viewports` | Confere as rotas em seis larguras |

## Estrutura

```
src/app/(site)      site público
src/app/(admin)     LFF Industries Control Panel
src/components      interface, organizada por contexto
src/content         conteúdo versionado: projetos, soluções, site
src/lib             domínio, dados, autenticação, validação, SEO, medição
prisma              schema, migrations e seed
design-system       fonte da verdade da marca
tests               unitários e ponta a ponta
```

## Conteúdo: banco ou repositório

O site lê sempre por `src/lib/content.ts`:

- Com `DATABASE_URL`, lê do MySQL. O painel publica, e o conteúdo vai ao ar na
  requisição seguinte.
- Sem `DATABASE_URL`, lê de `src/content/`. O site institucional funciona
  normalmente; o painel mostra "Painel ainda não configurado" em vez de fingir.

O seed usa o mesmo `src/content/` para importar os 15 projetos. Execute-o
separadamente após verificar as migrations e as contagens iniciais.

## Design System

`design-system/` é a fonte da verdade da identidade Black & Acid Green:

- `tokens/` — cores, espaços, raios, sombras, z-index e tipografia.
- `brand/` — brand book, uso do símbolo, tom de voz e acessibilidade.
- `public/brand/` — os doze SVGs oficiais da marca.

Regras que valem no código:

- Nenhum valor literal de cor, espaço, raio ou sombra. Sempre a variável.
- Texto sobre o verde é obsidian (`ink-on-brand`). Branco sobre `#B6FF00`
  reprova em contraste.
- Em fundo claro o símbolo é preto, nunca verde.
- Um lugar verde por tela.
- O anel de foco nunca sai.
- Nenhum número sem fonte declarada.

Antes de escrever interface, leia `design-system/CLAUDE.md`.

## Decisões de conteúdo

- **Nenhum preço público.** Escopo, prazo e investimento são definidos na
  negociação. Há teste automatizado que falha se um valor em reais voltar.
- **Indicadores de autoridade** referem-se à experiência acumulada do fundador,
  dentro e fora da LFF, e cada um declara a origem do número.
- **Natureza declarada por projeto.** Estudo conceitual não aparece como
  cliente, e produto próprio não aparece como trabalho contratado.

## Documentação

| Arquivo | Assunto |
| --- | --- |
| `ARCHITECTURE.md` | Decisões técnicas, estrutura e modelo de dados |
| `DEPLOY_HOSTINGER.md` | Deploy, migrations, backup, rollback |
| `SECURITY.md` | Autenticação, proteções e limitações conhecidas |
| `IMPLEMENTATION_PLAN.md` | Fases e escopo |
| `PROGRESS.md` | O que está pronto, em andamento e pendente |
| `CHANGELOG.md` | Histórico de versões |
| `REFERENCIAS-REDESIGN.md` | Pesquisa de referências do redesign anterior |

## Licença

Código e identidade visual são propriedade da LFF Industries.
