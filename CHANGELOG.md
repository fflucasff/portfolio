# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

---

## [3.0.0] — não publicado

Branch `feat/lff-website-3.0`. Reconstrução do site como plataforma Full Stack.

### Adicionado

- **Arquitetura**: Next.js 15 (App Router), TypeScript estrito, Prisma com
  MySQL, Zod, saída `standalone` para hospedagem Node.
- **Identidade Black & Acid Green**: tokens, tipografia e SVGs oficiais do
  Design System 2.0, versionados no repositório.
- **Fontes locais**: Space Grotesk, Manrope e IBM Plex Mono servidas pelo
  próprio domínio.
- **Páginas**: `/sobre`, `/solucoes` com oito páginas individuais, `/projetos`
  com estudo de caso por projeto, `/labs`, `/contato`, `/iniciar-projeto`,
  `/links`, `/privacidade` e 404 própria.
- **Portfólio premium**: sistema de apresentação com sete layouts, escolhidos
  por projeto, preservando a identidade visual de cada trabalho.
- **Filtros dinâmicos** por categoria, segmento, natureza e tecnologia.
- **Briefing em cinco etapas**, com progresso, validação por etapa e
  preservação de UTMs.
- **API de leads** com validação no servidor, limite de taxa por IP e campo
  armadilha contra envio automatizado.
- **LFF Industries Control Panel** em `/admin`: dashboard de dados reais, CRUD
  de projetos e produtos, leads com status, observações e exportação CSV,
  biblioteca de mídia, indicadores e configurações institucionais.
- **Publicação dinâmica**: cada escrita invalida as tags de cache do site, e o
  conteúdo vai ao ar sem novo commit nem novo build.
- **Autenticação**: scrypt, sessão persistida por hash do token, cookie
  HttpOnly SameSite=Strict, verificação de origem e auditoria.
- **SEO**: metadata por página, canonical, sitemap dinâmico, `robots.txt`,
  Open Graph, Twitter Card e dados estruturados (Organization, WebSite,
  Service, FAQPage, BreadcrumbList, CreativeWork).
- **Medição**: GA4 ou GTM carregados só quando o identificador existe no
  ambiente, com nove eventos de conversão e atribuição de origem.
- **Cabeçalhos de segurança**: CSP, HSTS, `nosniff`, `X-Frame-Options`,
  `Referrer-Policy` e `Permissions-Policy`.
- **Health check** em `/api/health`, sem expor informação sensível.
- **64 testes unitários** e documentação completa.

### Alterado

- Os 15 projetos migraram de `src/data/projetos.js` para
  `src/content/projects.ts`, preservando todo o estudo de caso e ganhando
  classificação de natureza mais precisa.
- Toda a copy foi revista com acentuação portuguesa correta.
- O símbolo da marca passou a ser servido a partir dos arquivos oficiais, nunca
  reconstruído em código.

### Removido

- **Preços públicos.** Nenhum valor comercial aparece no site. Há teste
  automatizado que falha se um valor em reais voltar ao conteúdo.
- **Prazo fixo** de sete dias úteis para landing page, que não estava
  autorizado a seguir válido.
- **"+100 projetos publicados pelo time"** como número da LFF Industries. O
  indicador foi reescrito como experiência acumulada do fundador, dentro e fora
  da empresa, com a origem declarada.
- Vite, React 18, `gh-pages` e a identidade cobalto anterior.
- A dependência `motion`, substituída por CSS e `IntersectionObserver`.

### Segurança

- Senha com scrypt e comparação em tempo constante.
- No banco fica apenas o SHA-256 do token de sessão.
- Autorização verificada no servidor em cada página e em cada ação.
- Upload validado pela assinatura do arquivo, com contenção de caminho.
- CSV de leads escapa valores que começariam como fórmula em planilha.

---

## [2.x] — 2025

Portfólio em Vite e React 18, publicado no GitHub Pages. Identidade cobalto com
Bricolage Grotesque e Instrument Sans. Histórico preservado no Git.
