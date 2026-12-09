# Plano de implementação

LFF Industries 3.0. Estado por fase em `PROGRESS.md`.

---

## Princípios que valeram em todas as fases

1. **Nada simulado como real.** Funcionalidade que não existe não aparece.
   Número sem fonte não vai ao ar. Painel sem banco diz que não está
   configurado, em vez de mostrar tela quebrada ou dado de exemplo.
2. **O código funciona ao fim de cada fase.** Build verde, typecheck limpo,
   testes passando.
3. **Design System é fonte da verdade.** Nenhum valor literal de marca.
4. **Pouca dependência.** `motion` foi removida quando CSS e
   `IntersectionObserver` resolveram melhor. Autenticação própria em vez de
   biblioteca, porque o projeto tem um tipo de usuário e nenhum login social.

---

## Fase 1 — Arquitetura, identidade e site institucional ✅

Auditoria do repositório, branch `feat/lff-website-3.0`, migração para
Next.js 15 com TypeScript estrito, Tailwind gerado dos tokens, fontes locais,
os 15 projetos migrados para conteúdo tipado, as páginas públicas, o sistema de
apresentação de projeto e o SEO básico.

**Decisões.** App Router pela combinação de Server Components, Route Handlers e
Server Actions no mesmo projeto. Nenhum recurso exclusivo da Vercel: a
aplicação roda como processo Node comum. Leitura sempre por
`src/lib/content.ts`, com fallback para o conteúdo versionado quando não há
banco.

**Correção no meio do caminho.** A primeira versão usava `motion` com
`whileInView`, que marca o elemento com `opacity: 0` no HTML do servidor —
conteúdo invisível antes do JavaScript. Trocado por CSS mais
`IntersectionObserver`, com o HTML nascendo visível.

## Fase 2 — Banco, leads e medição ✅

Schema Prisma para MySQL, migration inicial, seed idempotente, API de leads com
validação, limite de taxa e campo armadilha, briefing em cinco etapas,
atribuição de origem e os nove eventos de conversão.

**Decisões.** Listas como coluna `JSON`, porque MySQL não tem array e uma tabela
de junção para rótulos seria complexidade sem retorno. A confirmação de envio só
aparece depois da gravação; sem banco, a API responde 503 e oferece WhatsApp.

## Fase 3 — Autenticação e painel ✅

scrypt para senha, sessão persistida por hash do token, cookie HttpOnly
SameSite=Strict, verificação de origem, limite de taxa por IP e por conta,
auditoria, e o painel com dashboard, projetos, produtos, leads, mídia,
indicadores e configurações.

**Decisões.** Autorização verificada no servidor em cada página e em cada ação;
o layout não é a autorização e não há middleware decidindo acesso. Publicação
dinâmica por invalidação de tag de cache, para o conteúdo ir ao ar sem novo
build.

## Fase 4 — Labs, conteúdo e SEO avançado ◐

LFF Labs e as configurações institucionais estão prontos. Dados estruturados
completos, sitemap dinâmico e metadata lendo o banco.

**Fora do escopo desta entrega:** LFF Insights (tabelas criadas, sem
interface) e o CRUD de soluções. Os motivos estão em `PROGRESS.md`.

## Fase 5 — Qualidade, documentação e deploy ◐

64 testes unitários, typecheck e lint limpos, build verde, e a documentação
(`README`, `ARCHITECTURE`, `DEPLOY_HOSTINGER`, `SECURITY`, `PROGRESS`,
`CHANGELOG`).

**Pendente:** testes de ponta a ponta com Playwright e a verificação visual nas
seis larguras.

---

## Registro de decisões arquiteturais

| # | Decisão | Alternativa recusada | Por quê |
| --- | --- | --- | --- |
| 1 | Next.js 15 App Router | Manter Vite, ou Remix | Precisa de SSR para SEO, rotas reais e código de servidor. App Router cobre os três sem framework extra |
| 2 | Saída `standalone`, sem Edge | Edge Functions | Hostinger roda processo Node comum |
| 3 | MySQL com Prisma | PostgreSQL | MySQL é o que a hospedagem oferece |
| 4 | Listas como coluna JSON | Tabela de junção | MySQL não tem array; junção para rótulos é complexidade sem retorno |
| 5 | Autenticação própria | Biblioteca de autenticação | Um tipo de usuário, nenhum login social |
| 6 | scrypt do `node:crypto` | bcrypt, argon2 | Sem dependência nativa, que costuma falhar em hospedagem compartilhada |
| 7 | Hash do token no banco | Token em texto | Vazamento do banco não entrega sessão utilizável |
| 8 | Verificação no ponto de uso | Middleware | Middleware é fácil de contornar com rota nova |
| 9 | Leitura com fallback | Exigir banco sempre | O site institucional sobe mesmo sem banco, e o build não depende dele |
| 10 | Invalidação por tag | Rebuild no deploy | Publicar pelo painel sem novo build era requisito |
| 11 | Fontes locais | Google Fonts por CDN | Menos requisição externa, e o build não depende de rede |
| 12 | CSS e IntersectionObserver | `motion` | HTML nasce visível; uma dependência a menos |
| 13 | Assinatura do arquivo no upload | Extensão ou Content-Type | Os dois são informados pelo cliente |
| 14 | `UPLOADS_DIR` fora do build | `public/uploads` | A pasta da aplicação é substituída a cada deploy |
| 15 | Rota `/uploads/[...caminho]` | Alias no servidor web | Funciona igual em qualquer hospedagem, com contenção de caminho |
| 16 | Soluções em conteúdo versionado | CRUD no painel | Página longa e estruturada; o editor repetiria a estrutura inteira |
