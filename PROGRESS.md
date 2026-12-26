# Progresso

Estado da LFF Industries 3.0. Atualizado em **9 de dezembro de 2026**.

Branch: `feat/lff-website-3.0`. Nada foi publicado em produção.

---

## Pronto e verificado

### Arquitetura e identidade

- [x] Migração de Vite + React 18 para Next.js 15 (App Router) com TypeScript
      estrito. O `App.jsx` de 730 linhas foi desmontado em rotas e componentes.
- [x] Design System 2.0 aplicado: tokens, tipografia e os SVGs oficiais da
      marca, versionados em `design-system/` e `public/brand/`.
- [x] Fontes Space Grotesk, Manrope e IBM Plex Mono servidas localmente
      (22 arquivos `.woff2`, subconjuntos latin e latin-ext). Nenhuma
      requisição a `fonts.gstatic.com`.
- [x] Acentuação portuguesa correta em toda a copy.

### Conteúdo

- [x] Os 15 projetos migrados de `src/data/projetos.js` para
      `src/content/projects.ts`, preservando contexto, participação, problema,
      solução, decisão, resultado, tecnologias, links e ordem de destaque.
- [x] Natureza reclassificada: comercial, autoral, acadêmico, conceitual, SaaS.
      Estudo conceitual não aparece como cliente; produto próprio não aparece
      como trabalho contratado.
- [x] Oito soluções com página própria, problema, entregas, processo,
      tecnologias e FAQ.
- [x] Preços públicos removidos. Teste automatizado falha se um valor em reais
      voltar ao conteúdo.
- [x] Indicadores de autoridade com a fonte declarada, atribuídos à experiência
      do fundador e não à LFF como empresa.

### Páginas públicas

- [x] `/` — hero, autoridade, projetos selecionados, soluções, diferencial,
      Labs, metodologia, fundador, FAQ e CTA.
- [x] `/sobre`, `/solucoes`, `/solucoes/[slug]` (8), `/projetos`,
      `/projetos/[slug]` (15), `/labs`, `/contato`, `/iniciar-projeto`,
      `/links`, `/privacidade` e 404 própria.
- [x] Sistema de apresentação de projeto com sete layouts, escolhidos por
      projeto. As capturas mantêm a identidade original de cada trabalho.
- [x] Filtros dinâmicos do portfólio por categoria, segmento, natureza e
      tecnologia.

### Banco e painel

- [x] Schema Prisma para MySQL com 13 entidades, índices e relacionamentos.
- [x] Migration inicial gerada e aplicada em MySQL 8.0.46.
- [x] Seed idempotente, verificado em duas execuções seguidas (15 projetos,
      4 produtos, 4 indicadores, 15 chaves de configuração).
- [x] Autenticação com scrypt, sessão persistida por hash do token, cookie
      HttpOnly SameSite=Strict, verificação de origem, limite de taxa por IP e
      por conta, e auditoria de toda ação.
- [x] `/admin` com dashboard de dados reais, CRUD de projetos (publicar,
      despublicar, arquivar, duplicar, reordenar, excluir), produtos, leads com
      status e observações, exportação CSV, biblioteca de mídia, indicadores e
      configurações institucionais.
- [x] **Publicação dinâmica verificada.** Despublicar um projeto derrubou a
      página para 404, tirou a URL do sitemap (36 → 35) e reduziu a listagem
      (15 → 14). Republicar devolveu as três coisas. Sem novo build.
- [x] Alterar o slogan no painel apareceu no rodapé do site público.

### Leads

- [x] Briefing em cinco etapas com progresso, validação por etapa e volta entre
      etapas.
- [x] `POST /api/leads` com validação Zod, limite de taxa, campo armadilha e
      preservação de UTMs, referrer e página de entrada.
- [x] **Persistência verificada**: envio retornou 201 e o registro apareceu no
      MySQL com a atribuição (`utmSource=google`, `utmCampaign=institucional`).
- [x] Sem banco, a API responde 503 com texto honesto e oferece WhatsApp. A
      confirmação de sucesso só aparece depois da gravação.

### SEO e medição

- [x] Metadata por página, canonical, Open Graph, Twitter Card, sitemap
      dinâmico (36 URLs), `robots.txt` bloqueando `/admin` e `/api`.
- [x] Dados estruturados: Organization, WebSite, Service, FAQPage,
      BreadcrumbList e CreativeWork. Leem as configurações do banco, então uma
      edição no painel também atualiza o JSON-LD.
- [x] Imagem de compartilhamento 1200×630 gerada a partir do SVG oficial da
      marca.
- [x] Redirecionamentos das URLs antigas.
- [x] GA4 e GTM carregam só quando o identificador existe no ambiente. Nenhum
      ID no código.
- [x] Nove eventos de conversão por `data-track`, com um único ouvinte.

### Qualidade

- [x] 64 testes unitários passando: validação, hash de senha, limite de taxa,
      utilidades, leitura de imagem e regras de copy.
- [x] 57 testes de ponta a ponta (Playwright) passando em 1440×900 e 375×812:
      rotas públicas, navegação, SEO, acessibilidade, briefing de cinco etapas
      e o ciclo completo de criar, publicar, conferir no site e excluir um
      projeto pelo painel.
- [x] `npm run typecheck` e `npm run lint` limpos.
- [x] Build de produção verde, 37 rotas.
- [x] **Seis larguras conferidas** (375, 390, 768, 1024, 1440 e 1920) em 12
      rotas, por `npm run check:viewports`: nenhuma rolagem horizontal, nenhuma
      imagem quebrada, nenhuma imagem sem `alt` e nenhum erro de console.

### Lighthouse medido

Medições reais, Lighthouse 12 em Chrome headless, build de produção local,
emulação móvel padrão da ferramenta. **Não são estimativas.**

| Página | Performance | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| `/` | 93 | 100 | 100 | 100 |
| `/projetos` | 99 | 100 | 100 | 100 |
| `/solucoes/tracking-e-dados` | 96 | 100 | 100 | 100 |
| `/sobre` | 95 | 100 | 100 | 100 |

Metas do briefing: performance acima de 90, acessibilidade acima de 95, boas
práticas acima de 95 e SEO acima de 95. Todas atingidas.

Duas correções saíram dessa medição: a animação de entrada quebrava a semântica
de lista (`<ol>` com `<div>` dentro), e a listagem de projetos pulava de `h1`
para `h3`.

> Os números acima valem para o servidor local. Em produção, a latência da
> Hostinger e a rede real mudam a performance. Meça de novo depois do deploy.

---

## Produção na Hostinger · 09/12/2026

- Migration `20261209200751_inicial` verificada em `_prisma_migrations`, concluída
  e sem rollback. Antes da importação, as contagens de projetos, galerias,
  produtos, configurações, indicadores, administradores, mídia e leads eram zero.
- Importação inicial efetuada na Hostinger via phpMyAdmin, com SQL de inserção
  em transação. A consulta final confirmou 15 projetos, 4 produtos,
  4 indicadores, 15 configurações e 1 administrador. O sitemap lista os
  15 projetos. A reexecução local do seed preservou edições em um projeto,
  sua galeria, um produto e uma configuração.
- Administrador inicial criado. Login, cookie `HttpOnly`, `Secure` e
  `SameSite=Strict`, as sete telas administrativas, exportação CSV e logout
  verificados no domínio de produção.
- Diretório privado `lff-uploads` e variável `UPLOADS_DIR` configurados no
  hPanel. O primeiro redeploy da configuração falhou durante a geração estática
  do sitemap ao tentar acessar o MySQL. A correção passou no build isolado
  com o MySQL indisponível para a etapa do Next e em dois builds da Hostinger
  a partir do commit `02a77e0`, em Node.js 22.
- Upload e entrega da imagem de teste confirmados em produção. O redeploy
  manual preservou a URL e o SHA-256 dos bytes servidos
  (`ece9863056848bd4b2b9573424938196b26de0efed02bb92eb71943cfebe8ad2`).
  Após a exclusão pelo painel, a mesma URL sem cache respondeu HTTP 404.
- CRUD e publicação dinâmica de projeto fictício verificados. Rascunho em
  HTTP 404, edição e publicação em HTTP 200, inclusão imediata no sitemap e
  remoção confirmada no site e no sitemap. Lead fictício retornou HTTP 201,
  exibiu as UTMs no painel e foi removido por identificador exato.
- Backup manual `lff-uploads-backup-2026-12-09.tar.gz` criado no gerenciador
  da Hostinger, com permissão 600. A pasta de mídia está com permissão 700.
  Cron diário às 00h UTC, com rotação por dia da semana e execução
  validada sob demanda em 10/12/2026.
- Typecheck, lint e 64 testes unitários passaram. A suíte pública de 44
  testes em desktop e celular teve 35 aprovados na primeira execução. Os
  9 restantes passaram na reexecução direcionada com um worker.

---

## Dependências e recuperação de mídia · 09–10/12/2026

- A partir de `67ec344`, as auditorias npm registraram 4 entradas de
  produção e 13 no total. O worktree aplicou PostCSS 8.5.34 também ao
  Next.js 15.5.29, migrou para Zod 4.6.7 e removeu `sanitize-html` e
  seus tipos, sem uso no aplicativo. As dependências de desenvolvimento
  ESLint, tsx, Vitest e os tipos do Node foram ajustadas.
- Em Linux com Node.js 22.24.0 e npm 10.9.9, passaram `npm ci`, a verificação
  da árvore de dependências, typecheck, lint, 64 testes unitários, build e
  57 testes E2E com MySQL de teste. `npm audit` e `npm audit --omit=dev`
  retornaram zero vulnerabilidades. A produção permanece em `67ec344`.
- A Hostinger gerou um tar.gz da biblioteca de mídia com um PNG fictício.
  O arquivo foi extraído em uma pasta isolada e o PNG restaurado correspondeu
  aos 68 bytes originais, com SHA-256
  `3ca2cfbf168de42964f586f5265c4715bdc593bfe9c51ab65b0364aade7ac782`.
  A mídia fictícia foi retirada de produção e a URL voltou a HTTP 404.
  A aplicação isolada também serviu os bytes restaurados pela rota `/uploads`.
- O cron com comando inline foi substituído por `backup-media-hostinger.sh`.
  O cron diário, acionado sob demanda, gerou `lff-backups/Thu.tgz` às 00h40
  de Brasília em 10/12. A cópia tem permissão 600 e foi extraída em uma segunda
  pasta isolada. Ela continha três diretórios e nenhum arquivo depois da
  limpeza da mídia fictícia. O cron anterior e o temporário foram removidos.

## Pendente

### P0

- [ ] Publicar, em etapa própria, o patch de dependências validado em isolamento.
      A revisão ampla de segurança da aplicação permanece pendente.
- [ ] Investigar a latência intermitente observada na primeira execução
      paralela dos testes públicos. Uma verificação HTTP posterior respondeu
      em menos de 250 ms para as dez rotas consultadas.

### P1

- [ ] **Imagens reais dos produtos do Labs.** Donna, Escopo, OpDate e Controle
      de Gastos usam hoje a mesma captura do portfólio.
- [ ] **Aristeu e LFF GovTech Radar.** Citados no briefing, mas sem informação
      confirmada. Ficaram de fora para não inventar estágio nem
      funcionalidade. Cadastrar pelo painel quando houver dado real.
- [ ] **Medição em produção.** Criar as contas GA4 e GTM e preencher
      `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID`. Nada dispara sem isso.
- [ ] **Google Search Console.** Cadastrar o domínio e enviar o sitemap.
- [ ] **CRUD de soluções.** Hoje as oito soluções vivem em
      `src/content/services.ts`. A página de cada uma é longa e estruturada; um
      editor exigiria repetir essa estrutura no painel. Avaliar se vale.

### P2

- [ ] **LFF Insights.** As tabelas `Article` e `ArticleCategory` existem no
      schema, mas não há interface nem rota. Definir a sanitização de HTML
      com a implementação do editor.
- [ ] **LFF Project Studio no servidor.** A captura por URL no backend depende
      de Chromium na hospedagem, o que compartilhada normalmente não tem, e
      exigiria proteção contra SSRF. **O que existe e funciona:**
      `npm run shots -- --url "https://exemplo.com" --slug meu-projeto` captura
      localmente em 1440×900, 768×1024 e 390×844, em 2x, com animação desligada,
      e salva em `public/img/projetos/`. A composição em template (moldura,
      fundo, desktop + mobile) é feita pelos sete layouts do showcase, escolhidos
      por projeto no painel.
- [ ] **Galeria por projeto.** O modelo `ProjectMedia` e a renderização
      existem, mas o painel ainda não tem a interface de gerenciar a galeria.
      Hoje só a capa é editável.
- [ ] **Recorte e posição focal** na biblioteca de mídia.
- [ ] **Conversão automática para WebP/AVIF** no upload. Hoje o arquivo é
      gravado como veio; o `next/image` converte na entrega.

---

## Limitações conhecidas

| Limitação | Onde | Impacto |
| --- | --- | --- |
| Limite de taxa em memória | `src/lib/rate-limit.ts` | Zera quando o processo reinicia |
| CSP com `'unsafe-inline'` | `next.config.mjs` | Exigência do runtime do Next; trocar por nonce custaria o cache estático |
| Sem 2FA | Painel | Senha forte e sessão curta são a proteção atual |
| Recuperação de senha por script | `npm run db:admin` | Exige acesso ao servidor |
| Escrita de mídia exige `UPLOADS_DIR` | Biblioteca de mídia | Configure um diretório privado e persistente antes de habilitar uploads |

---

## Como retomar

1. Leia `ARCHITECTURE.md` para as decisões e a estrutura.
2. `npm install`, copie `.env.example` para `.env` e preencha.
3. Sem MySQL à mão, deixe `DATABASE_URL` vazia: o site institucional sobe pelo
   conteúdo versionado.
4. Com MySQL: `npm run db:migrate:dev`, `npm run db:seed`, `npm run db:admin`.
5. `npm run dev`.
6. Antes de qualquer commit: `npm run typecheck`, `npm run lint`, `npm test` e
   `npm run build`.

Para subir um MySQL de teste rapidamente:

```powershell
docker run -d --name lff-mysql-dev -e MYSQL_ROOT_PASSWORD=lffroot -e MYSQL_DATABASE=lff -e MYSQL_USER=lff -e MYSQL_PASSWORD=lffpass -p 3307:3306 mysql:8.0
```

`prisma migrate dev` precisa de um banco sombra, então rode-o com o usuário
`root` do contêiner. Em produção, só `prisma migrate deploy`.

## Página inicial e links · 26/12/2026

- Binário inspirado em 8cfff95 e faixa contínua com pausa e movimento reduzido.
- Build, TypeScript, lint dos arquivos alterados e 64 testes passaram. Chromium
  em 390 e 1440 px confirmou movimento, pausa e preferência de movimento reduzido.
- npm ci instalou 407 pacotes locais. npm audit completo e --omit=dev retornaram
  zero. Falta comparar os 8 achados da Hostinger com os pacotes e versões do painel.

### Correção dos alertas da Hostinger

- Next.js e eslint-config-next atualizados de 15.5.29 para 15.5.31.
  A versão cobre os sete CVEs legíveis do painel de 26/12/2026.
  O último identificador estava oculto. Conferir a próxima análise da Hostinger.
- Build Next sem migrations, TypeScript, 64 testes e ambas as auditorias npm
  passaram. Página inicial, projetos, login e saúde responderam 200 localmente.
