# Segurança

O que está implementado, o que é limitação conhecida e como reportar um
problema.

---

## Reportar uma vulnerabilidade

Escreva para **lff.industries@gmail.com** com o passo a passo para reproduzir.
Não abra issue pública.

---

## Autenticação

| Item | Como está |
| --- | --- |
| Senha | `scrypt` (`node:crypto`), N=2^15, r=8, p=1, sal de 16 bytes, hash de 64 bytes |
| Comparação | `timingSafeEqual`, tempo constante |
| Normalização | `NFKC` antes do hash, para acento não quebrar o login |
| Cadastro | Só por `npm run db:admin`. Não existe cadastro público |
| Troca de senha | Encerra todas as sessões abertas daquele usuário |

A resposta de login é a mesma para e-mail inexistente, conta inativa e senha
errada: "E-mail ou senha incorretos." Toda tentativa negada vai para o log de
auditoria.

## Sessão

- Token aleatório de 32 bytes (`base64url`) no cookie.
- No banco fica apenas o **SHA-256** do token. Quem lê a tabela não consegue
  montar um cookie válido.
- Cookie `HttpOnly`, `SameSite=Strict`, `Secure` em produção, com expiração.
- Validade padrão de 8 horas (`AUTH_SESSION_MINUTES`).
- Sessões vencidas são apagadas a cada login.
- Nenhum token sensível vai para `localStorage`.

## Autorização

Cada página e cada ação do painel chama `exigirAdmin()` **no servidor**. O
layout não é a autorização: ele renderiza depois da verificação, mas a
verificação acontece de novo em toda Server Action e em toda rota.

Não há middleware decidindo acesso. Middleware roda antes da requisição chegar à
rota e é fácil de contornar com uma rota nova; a verificação no ponto de uso
não é.

## CSRF

Duas camadas:

1. Cookie de sessão `SameSite=Strict`, que o navegador não envia em navegação
   vinda de outro site.
2. `assertSameOrigin()` em toda ação de escrita: quando há cabeçalho `Origin`,
   ele precisa bater com o host da requisição ou com `NEXT_PUBLIC_SITE_URL`.

## Limite de taxa

| Operação | Limite | Janela |
| --- | --- | --- |
| Login por IP | 10 tentativas | 15 minutos |
| Login por conta | 5 tentativas | 15 minutos |
| Envio de lead por IP | 5 envios | 10 minutos |

Os dois baldes de login existem para que um atacante em outro endereço não
consiga bloquear a conta do administrador.

**Limitação conhecida:** o estado vive na memória do processo. Na Hostinger a
aplicação roda como processo único, então o limite vale para o site inteiro —
mas **ele zera quando o processo reinicia**. Se um dia houver mais de uma
instância, `src/lib/rate-limit.ts` precisa migrar para uma tabela.

## Validação de entrada

Tudo que entra passa por Zod (`src/lib/validation.ts`), no servidor, mesmo
quando o cliente já validou.

- URLs aceitam **apenas** `http:` e `https:`. `javascript:` e `data:` são
  recusados.
- Caminhos de mídia aceitam caminho interno (`/img/...`) ou URL http(s).
  Caminho protocolo-relativo (`//outro-site/x.png`) é recusado.
- Slugs seguem `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Cores exigem hexadecimal.
- Todo campo tem limite de tamanho.

## Upload de arquivo

- Tipo conferido pela **assinatura do arquivo**, não pela extensão nem pelo
  `Content-Type` enviado pelo navegador.
- Formatos aceitos: JPEG, PNG, WebP, AVIF e GIF. Nada executável.
- Limite de 8 MB por arquivo e 8000px por lado.
- O nome é reescrito: slug do original mais sufixo aleatório. O nome enviado
  nunca vira caminho.
- A pasta de destino é normalizada e verificada: nada grava fora de
  `UPLOADS_DIR`.
- A rota `/uploads/[...caminho]` resolve o caminho absoluto e recusa qualquer
  coisa que saia do diretório base, além de servir só extensões conhecidas com
  `X-Content-Type-Options: nosniff`.
- Mídia referenciada por projeto ou produto não pode ser excluída.

## SQL

Todo acesso passa pelo Prisma Client, com consultas parametrizadas. A única
consulta crua é `SELECT 1` no health check, sem entrada do usuário.

## XSS

- Nenhum conteúdo de usuário é renderizado como HTML. O site não tem
  `dangerouslySetInnerHTML` com dado de entrada: os três usos são JSON-LD
  gerado pela aplicação e o script de ativação do reveal, ambos com conteúdo
  fixo.
- O JSON-LD escapa `<` para `<`, para não fechar a tag `script`.
- `sanitize-html` está no projeto para o editor de artigos (LFF Insights), que
  **ainda não foi implementado**. Quando for, todo HTML salvo passa por ele
  antes de ir ao ar.

## Cabeçalhos HTTP

Definidos em `next.config.mjs` para todas as rotas:

| Cabeçalho | Valor |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'`, scripts só do próprio domínio e do Google Tag Manager, `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'self'`, `upgrade-insecure-requests` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | câmera, microfone, geolocalização e browsing-topics desligados |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |

**Limitação conhecida:** a CSP usa `'unsafe-inline'` em `script-src`. O runtime
do Next injeta scripts inline no bootstrap e, sem isso, a aplicação não
hidrata. Trocar por nonce exigiria renderização dinâmica em todas as páginas, o
que custaria o cache estático do site institucional. A decisão foi preservar a
performance e manter o resto da política restritiva.

## Auditoria

Toda ação administrativa grava em `audit_log`: quem, o quê, em qual entidade,
quando e de qual IP. Inclui login, login negado, criação, edição, mudança de
status, duplicação e exclusão. O dashboard mostra as oito últimas.

## Segredos

- Nenhum segredo no código ou no repositório. `.env` está no `.gitignore`;
  `.env.example` lista as variáveis sem valor.
- Segredos **não são editáveis pelo painel**. Só por variável de ambiente.
- O health check não expõe versão, caminho, credencial nem detalhe de erro.
- O CSV de leads escapa valores que começam com `=`, `+`, `-` ou `@`, para que
  uma planilha não execute o conteúdo como fórmula.

## Dados pessoais

- Leads ficam no banco do próprio site. Não são enviados a plataforma de
  anúncio nenhuma.
- A página `/privacidade` descreve o que é coletado, por quê, por quanto tempo
  e como pedir exclusão.
- O IP é usado apenas para o limite de taxa e para a auditoria administrativa.
- `/admin` e `/api` são bloqueados no `robots.txt`, e o painel responde
  `noindex, nofollow, nocache`.

## O que não está implementado

Registrado para não parecer que existe:

- **Segundo fator.** Não há 2FA no painel.
- **Recuperação de senha.** A troca é pelo script, com acesso ao servidor.
- **Bloqueio permanente de conta.** O limite de taxa é por janela de tempo.
- **Rotação automática de sessão.** O token vale até expirar ou até o logout.
- **Verificação de integridade de dependência** além do `package-lock.json`.
