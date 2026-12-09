# Arquitetura

LFF Industries 3.0 — website institucional, portfólio e plataforma de conteúdo.

---

## Decisões, e por quê

### Next.js 15 com App Router, no lugar de Vite + React 18

A versão anterior era uma SPA estática no GitHub Pages: todo o site cabia em um
`App.jsx` de 730 linhas, sem rota, sem servidor e sem como gravar nada. Com
hospedagem própria, três coisas passaram a ser possíveis e necessárias: HTML
renderizado no servidor para SEO, rotas reais por projeto e serviço, e código de
servidor para persistir leads e servir o painel.

App Router foi escolhido por permitir Server Components (menos JavaScript no
cliente), Route Handlers e Server Actions no mesmo projeto, sem framework extra.

**O que foi deixado de fora:** Edge Runtime, Middleware para autorização e
qualquer recurso exclusivo da Vercel. A aplicação roda como processo Node comum
atrás do proxy da Hostinger.

### TypeScript estrito

`strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`,
`noFallthroughCasesInSwitch`. O custo é escrever mais tipo; o ganho é que erro
de dado (campo nulo vindo do banco, índice fora da lista) aparece no
`npm run typecheck`, não em produção.

### Tailwind gerado a partir dos tokens

`tailwind.config.js` é a versão do Design System 2.0 com o `content` ajustado
para `src/`. Toda cor, espaço, raio, sombra e z-index aponta para uma variável
CSS definida em `src/styles/tokens.css`. Nenhum valor literal de marca aparece
no código da interface.

A escala tipográfica virou classe (`t-display-xl`, `t-h2`, `t-label`) em
`globals.css`, com `clamp()` nos tamanhos grandes para o título caber em 375px
sem media query.

### Leitura com fallback: banco, ou conteúdo versionado

`src/lib/content.ts` é a única porta de leitura do site público. Cada função
tenta o banco; se `DATABASE_URL` não existir, devolve o conteúdo de
`src/content/`.

```
página → getProjects() → prisma? → MySQL
                       → não     → src/content/projects.ts
```

Isso resolve três problemas de uma vez:

1. O site institucional sobe mesmo sem banco, em vez de quebrar.
2. O build não depende do banco estar no ar.
3. O seed e o fallback leem o mesmo arquivo, então não existe "conteúdo do
   código" divergindo do "conteúdo do banco" no primeiro deploy.

As leituras passam por `unstable_cache` com tags (`lff:projects`,
`lff:products`, `lff:settings`, `lff:stats`) e revalidação de 5 minutos.

### Publicação dinâmica por invalidação de tag

Quando o painel grava, a ação chama `revalidateTag` nas tags afetadas e
`revalidatePath` nas rotas afetadas. O conteúdo vai ao ar na requisição
seguinte, sem novo commit e sem novo build. Foi verificado em desenvolvimento:
despublicar um projeto derruba a página para 404 e tira a URL do sitemap;
republicar devolve as duas coisas.

### Prisma com MySQL

Prisma dá migrations versionadas e tipos gerados a partir do schema. MySQL
porque é o que a Hostinger oferece.

Dois detalhes que valem registro:

- Listas (`tecnologias`, `funcionalidades`, `tags`) são colunas `JSON`. MySQL
  não tem array, e uma tabela de junção para uma lista de rótulos seria
  complexidade sem retorno. `comoListaDeTexto()` normaliza a leitura.
- `prisma migrate dev` precisa criar um banco sombra, coisa que usuário de
  hospedagem compartilhada não costuma poder. Em produção usa-se só
  `prisma migrate deploy`.

### Autenticação própria, sem biblioteca

O painel tem um único tipo de usuário e nenhum login social. Uma biblioteca de
autenticação traria adaptadores, provedores e um modelo de conta que o projeto
não usa.

O que foi construído:

- **Senha**: `scrypt` do `node:crypto`, N=2^15, sal de 16 bytes, comparação em
  tempo constante. Sem dependência nativa, o que importa numa hospedagem
  compartilhada onde compilar binário costuma falhar.
- **Sessão**: token aleatório de 32 bytes no cookie; no banco fica só o
  SHA-256 do token. Vazamento do banco não entrega sessão utilizável. Cookie
  `HttpOnly`, `SameSite=Strict`, `Secure` em produção.
- **Autorização**: cada página e cada ação chama `exigirAdmin()` no servidor.
  O layout do painel **não** é a autorização — ele é conveniência.

`src/lib/password.ts` fica separado de `src/lib/auth.ts` porque o script de
criação de administrador roda fora do Next, onde `server-only` não resolve.

### Server Actions para escrita, Route Handler para leads

As escritas do painel são Server Actions: o formulário envia direto, sem
endpoint intermediário, e a revalidação acontece no mesmo lugar da gravação.

O formulário público de lead usa `POST /api/leads` porque precisa responder a
um `fetch` com erros por campo, ser testável por `curl` e aplicar limite de taxa
antes de qualquer trabalho.

### Reveal sem dependência de JavaScript para exibir conteúdo

A primeira versão usava `motion` com `whileInView`, que marca o elemento com
`opacity: 0` no HTML do servidor. Conteúdo que só aparece depois do JavaScript é
risco para indexação e para quem navega com script bloqueado.

A versão atual: o HTML nasce visível. Um script inline marca
`data-reveal-ativo="sim"` no `<html>` antes da pintura, e só então o CSS esconde
para animar a entrada por `IntersectionObserver`. Sem JavaScript, nada some. Com
`prefers-reduced-motion`, a regra global anula a transição. A dependência
`motion` foi removida.

---

## Estrutura

```
src/
  app/
    layout.tsx              documento, fontes, medição, metadata global
    globals.css             tokens, fontes locais, Tailwind, escala tipográfica
    (site)/                 site público: header, footer, JSON-LD
      page.tsx              home
      sobre, solucoes, projetos, labs, contato,
      iniciar-projeto, links, privacidade
    (admin)/admin/
      login, indisponivel
      (painel)/             guarda de sessão + sidebar
        page.tsx            dashboard
        projetos, produtos, leads, midia, indicadores, configuracoes
    api/
      leads/route.ts        recebimento de lead
      health/route.ts       verificação de saúde
    uploads/[...caminho]/   serve a mídia do diretório persistente
    sitemap.ts, robots.ts
  components/
    ui/        primitivas do Design System
    site/      header, footer, logo, reveal, CTA, medição
    home/      seções da home
    project/   showcase, card, filtros
    forms/     briefing, contato
    admin/     shell e formulários do painel
  content/     conteúdo versionado: projetos, soluções, site
  lib/
    content.ts     leitura pública, banco ou conteúdo versionado
    db.ts          cliente Prisma, nulo sem DATABASE_URL
    auth.ts        sessão, auditoria, verificação de origem
    password.ts    hash de senha (roda fora do Next)
    validation.ts  schemas Zod de tudo que entra
    uploads.ts     biblioteca de mídia
    rate-limit.ts  limite de taxa em memória
    seo.ts         metadata e dados estruturados
    tracking.ts    eventos e atribuição
    types.ts       tipos de domínio
    admin/         ações, sessão e leitura do painel
prisma/
  schema.prisma, migrations/, seed.ts
design-system/   fonte da verdade da marca, versionada no repositório
scripts/
  create-admin.ts, build-og.mjs
tests/
  unit/, e2e/
```

---

## Modelo de dados

```
AdminUser 1─* AdminSession
AdminUser 1─* AuditLog
AdminUser 1─* LeadNote

Lead 1─* LeadNote

Project 1─* ProjectMedia

Product        (independente)
Article *─1 ArticleCategory
SiteSetting    (chave/valor)
StatItem       (indicadores de autoridade)
MediaAsset     (biblioteca de mídia)
```

Índices onde a consulta realmente acontece: `project(status, destaque, ordem)`,
`lead(status)`, `lead(criadoEm)`, `audit_log(criadoEm)`,
`admin_session(expiraEm)`.

`Article` e `ArticleCategory` existem no schema mas **não têm interface**: o
LFF Insights é P2 e não foi implementado. As tabelas ficam criadas para que a
próxima fase não precise de migration de reestruturação.

---

## Biblioteca de mídia

O upload é validado por **assinatura do arquivo**, não por extensão nem pelo
`Content-Type` do navegador: os primeiros bytes precisam bater com JPEG, PNG,
WebP, AVIF ou GIF. Limite de 8 MB e 8000px por lado. O nome é reescrito a partir
de um slug do original mais um sufixo aleatório, então o nome enviado nunca vira
caminho.

Os arquivos vão para `UPLOADS_DIR`, que deve ficar **fora** da pasta da
aplicação para sobreviver ao redeploy. Como o Next não serve arquivos de fora de
`public/`, a rota `/uploads/[...caminho]` entrega a mídia com contenção de
caminho (nada sai do diretório base) e `Cache-Control` imutável.

Em produção, novos uploads exigem `UPLOADS_DIR` absoluto e fora da aplicação.
Em desenvolvimento, `public/uploads` é o padrão quando a variável está ausente.

---

## Captura de telas dos projetos

O briefing pediu um "LFF Project Studio" com captura automatizada. A conclusão
honesta: **hospedagem compartilhada normalmente não tem as bibliotecas do
Chromium**, e instalar Playwright no servidor costuma falhar ou estourar a
cota de disco.

O que existe hoje:

- O sistema de apresentação (`src/components/project/showcase.tsx`) com sete
  layouts, escolhidos por projeto no painel.
- A biblioteca de mídia para subir capturas feitas localmente.

O que ficou pendente, com o caminho definido: um script CLI local
(`scripts/capture-screenshots.ts`, previsto em `package.json` como `npm run
shots`) usando o Playwright que já está no `devDependencies`, para gerar
capturas em 1440×900, 768×1024 e 390×844 e salvar em `public/img/projetos/`. A
captura por URL **no servidor** não será implementada sem antes confirmar o
Chromium na Hostinger, e exigiria proteção contra SSRF (bloqueio de IP privado,
`localhost`, metadados de infraestrutura e redirecionamento).

---

## Medição

`src/lib/tracking.ts` concentra os eventos. Nenhum identificador fica no código:
GA4 ou GTM só carregam quando `NEXT_PUBLIC_GA_ID` ou `NEXT_PUBLIC_GTM_ID`
existem. Sem eles, nenhum script de terceiro é injetado.

Os eventos são disparados por `data-track` em links e botões, lidos por um único
ouvinte no documento, para que nenhuma página precise repetir a chamada. O
briefing dispara `briefing_start`, `briefing_step_complete`, `briefing_submit` e
`lead_created`.

A atribuição (UTMs, referrer, página de entrada) é capturada no cliente, guardada
na sessão do navegador e enviada junto com o lead, onde fica gravada no banco.

---

## Performance

- Fontes **locais**, em `public/fonts`, com `font-display: swap` e apenas os
  subconjuntos `latin` e `latin-ext`. Nenhuma requisição a `fonts.gstatic.com`,
  e o build não depende de rede.
- Imagens pelo `next/image`, com AVIF e WebP, `sizes` por contexto e
  `priority` só na primeira dobra.
- JavaScript compartilhado: ~103 kB. Páginas públicas ficam entre 104 e 116 kB
  no primeiro carregamento.
- Páginas públicas e sitemap são renderizados em runtime. As consultas
  públicas continuam em cache por tag por até 5 minutos, com invalidação
  pelo painel. O `next build` compila sem consultar o banco nas páginas.
