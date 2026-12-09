# Deploy na Hostinger

Guia operacional da LFF Industries 3.0 na Hostinger Unlimited, com aplicação
Node.js e banco MySQL.

> **Antes de tudo.** Nada aqui foi executado na conta da Hostinger durante o
> desenvolvimento. Os passos seguem a documentação do hPanel e o comportamento
> padrão de uma aplicação Node.js. Os pontos que **precisam ser conferidos na
> sua conta** estão marcados com **[verificar]** — se algum deles não existir no
> seu plano, a seção "Se algo não existir no plano" no fim do documento diz o
> que fazer.

---

## 1. O que a aplicação exige

| Item | Exigência | Por quê |
| --- | --- | --- |
| Node.js | 20.9 ou superior | Next.js 15 e o Prisma Client |
| MySQL | 8.0 ou superior (5.7 serve) | Tipos `JSON` e `LongText` do schema |
| Memória | ~512 MB livres para o processo | Build do Next e o engine do Prisma |
| Disco | ~400 MB com `node_modules` | Mais o que a biblioteca de mídia crescer |
| Porta | definida pelo painel, lida em `PORT` | `next start` respeita `process.env.PORT` |

**[verificar]** No hPanel, em *Avançado → Node.js* (ou *Websites → Gerenciar →
Node.js*), confirme a versão de Node disponível. Se a maior for 18.x, a
aplicação **não sobe**: fale com o suporte antes de seguir.

---

## 2. Criar o banco MySQL

1. hPanel → *Bancos de dados → Gerenciamento de bancos MySQL*.
2. Crie o banco, por exemplo `uXXXXXX_lff`.
3. Crie o usuário, por exemplo `uXXXXXX_lff`, com uma senha forte.
4. Associe o usuário ao banco com **todos os privilégios**.
5. Anote **host**, **porta** (normalmente 3306), **banco**, **usuário** e **senha**.

A URL de conexão fica assim:

```
mysql://uXXXXXX_lff:SENHA@localhost:3306/uXXXXXX_lff
```

Na Hostinger o host costuma ser `localhost` quando a aplicação roda no mesmo
servidor. **[verificar]** se o painel indicar outro host, use o que ele mostrar.

> **Importante.** O usuário de um banco compartilhado quase nunca pode criar
> outro banco. Por isso **nunca rode `prisma migrate dev` em produção** — ele
> precisa de um banco sombra. Em produção use só `prisma migrate deploy`, que
> não cria nada além das tabelas do schema.

---

## 3. Criar a aplicação Node.js

1. hPanel → *Avançado → Node.js* → **Criar aplicação**.
2. Preencha:
   - **Versão do Node**: 20 ou superior.
   - **Raiz da aplicação**: por exemplo `/home/uXXXXXX/domains/lffindustries.com/app`.
   - **URL da aplicação**: `lffindustries.com`.
   - **Arquivo de inicialização**: deixe o padrão; o comando de start é definido
     no passo 6.
3. Anote a **porta** que o painel reservou, se ele mostrar uma.

---

## 4. Conectar o repositório GitHub

1. hPanel → *Avançado → Git*.
2. **Repositório**: `https://github.com/fflucasff/portfolio`.
3. **Branch**: `main` (publique só depois de validar `feat/lff-website-3.0`).
4. **Diretório**: a mesma raiz da aplicação do passo 3.
5. Depois de criar, copie a **URL de webhook** e cadastre no GitHub em
   *Settings → Webhooks* para que cada push faça o deploy.

**[verificar]** Se o Git do hPanel só fizer `git pull` sem rodar build, o passo
6 precisa ser executado por SSH a cada deploy, ou pelo botão de *Deploy* da
aplicação Node.js.

---

## 5. Variáveis de ambiente

No hPanel, na aplicação Node.js, cadastre:

| Variável | Valor | Observação |
| --- | --- | --- |
| `NODE_ENV` | `production` | |
| `NEXT_PUBLIC_SITE_URL` | `https://lffindustries.com` | Sem barra no fim |
| `DATABASE_URL` | a URL do passo 2 | |
| `AUTH_SECRET` | gere com o comando abaixo | Nunca reutilize entre ambientes |
| `AUTH_SESSION_MINUTES` | `480` | 8 horas |
| `UPLOADS_DIR` | `/home/uXXXXXX/lff-uploads` | **Fora** da raiz da aplicação |
| `NEXT_PUBLIC_GA_ID` | vazio até existir a conta | |
| `NEXT_PUBLIC_GTM_ID` | vazio até existir a conta | |

Gere o segredo de sessão:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

> `UPLOADS_DIR` precisa ficar fora da pasta que o deploy substitui. Se ficar
> dentro, **toda imagem enviada pelo painel some no próximo deploy**. Crie a
> pasta por SSH antes do primeiro deploy:
>
> ```powershell
> ssh uXXXXXX@SEU_HOST "mkdir -p /home/uXXXXXX/lff-uploads && chmod 755 /home/uXXXXXX/lff-uploads"
> ```

---

## 6. Build e start

Comandos, na raiz da aplicação:

```powershell
npm ci --omit=dev=false
```

```powershell
npm run build
```

```powershell
npm run start
```

- `npm run build` roda `prisma generate` antes do `next build`.
- `npm run start` executa `next start`, que lê a porta de `process.env.PORT`.

**[verificar]** No campo *Startup command* da aplicação Node.js, use
`npm run start`. Se o painel exigir um arquivo em vez de um comando, aponte para
`node_modules/next/dist/bin/next` com o argumento `start`.

### Se a memória não aguentar o build no servidor

Rode o build na sua máquina e envie o resultado:

```powershell
npm run build
```

Depois suba as pastas `.next`, `public`, `prisma`, `package.json` e
`package-lock.json`, e rode `npm ci --omit=dev` no servidor. O projeto também
gera saída `standalone` (`next.config.mjs`), o que permite subir apenas
`.next/standalone`, `.next/static` e `public` quando o espaço for curto.

---

## 7. Migrations, seed e administrador

Pela primeira vez, por SSH, na raiz da aplicação:

```powershell
npx prisma migrate deploy
```

```powershell
npm run db:seed
```

```powershell
npm run db:admin -- --email "voce@lffindustries.com" --nome "Lucas Figueiredo Fernandes"
```

O último comando imprime a senha gerada **uma única vez**. Guarde no gerenciador
de senhas antes de fechar o terminal. Para definir a senha você mesmo, use
`ADMIN_PASSWORD` no ambiente do comando.

Não existe cadastro público de administrador: esse script é o único caminho.

Para trocar a senha depois, rode o mesmo comando com o mesmo e-mail — ele
atualiza o hash e **encerra todas as sessões abertas** daquele usuário.

---

## 8. Domínio, SSL e redirecionamentos

1. hPanel → *Domínios*: aponte `lffindustries.com` para a aplicação.
2. hPanel → *Segurança → SSL*: emita o certificado gratuito e ligue
   **Forçar HTTPS**.
3. O cabeçalho `Strict-Transport-Security` já sai da aplicação
   (`next.config.mjs`). Só ligue HSTS depois de confirmar que o HTTPS funciona
   em `www` e sem `www`.
4. Redirecionamentos de URLs antigas já estão no código:
   `/identidade.html` → `/`, `/links.html` → `/links`, `/servicos` → `/solucoes`
   e `/portfolio` → `/projetos`.

**[verificar]** O site anterior estava no GitHub Pages com o arquivo
`public/CNAME`. Depois que a Hostinger responder pelo domínio, desligue o
GitHub Pages no repositório para não haver dois destinos para o mesmo nome.

---

## 9. Verificação pós-deploy

Rode, trocando o domínio quando for o caso:

```powershell
curl -s https://lffindustries.com/api/health
```

Esperado: `{"status":"ok","banco":"ok", ...}`. Se vier `banco:"indisponivel"`,
a `DATABASE_URL` está errada ou o MySQL não aceita conexão da aplicação.

Confira ainda:

- `https://lffindustries.com/` abre e mostra os projetos.
- `https://lffindustries.com/sitemap.xml` lista as URLs.
- `https://lffindustries.com/robots.txt` bloqueia `/admin` e `/api`.
- `https://lffindustries.com/admin` pede login.
- Envie um lead de teste pelo `/iniciar-projeto` e confirme que ele aparece em
  `/admin/leads`. Depois apague o registro de teste pelo painel.

---

## 10. Backup

**Banco**, por SSH:

```powershell
mysqldump -u uXXXXXX_lff -p uXXXXXX_lff > backup-lff-$(date +%F).sql
```

**Mídia**:

```powershell
tar -czf uploads-lff-$(date +%F).tar.gz -C /home/uXXXXXX lff-uploads
```

A Hostinger também faz backup automático no plano Unlimited.
**[verificar]** a frequência em *Arquivos → Backups* e, se for semanal, mantenha
o `mysqldump` antes de qualquer alteração grande.

---

## 11. Logs

- Aplicação: hPanel → *Avançado → Node.js* → a aplicação → **Logs**.
- Servidor web: hPanel → *Avançado → Logs de erro*.
- A aplicação escreve no `stdout`/`stderr`. Falhas de gravação de lead e de
  salvamento no painel saem com o prefixo `[leads]` ou `[admin]`.

---

## 12. Redeploy e rollback

**Redeploy**: push na branch conectada, ou o botão *Deploy* no hPanel. Depois do
push, rode `npm ci`, `npm run build` e reinicie a aplicação se o painel não
fizer isso sozinho.

**Rollback**, por SSH, na raiz da aplicação:

```powershell
git log --oneline -10
```

```powershell
git checkout <hash-da-versao-boa> && npm ci && npm run build
```

Reinicie a aplicação pelo hPanel.

> **Migrations não voltam sozinhas.** Se o rollback cruzar uma migration, use o
> `mysqldump` do passo 10 para restaurar o banco. Por isso: backup antes de
> qualquer deploy que inclua migration.

---

## 13. Se algo não existir no plano

| Situação | O que fazer |
| --- | --- |
| Node.js indisponível ou abaixo de 20 | O site não roda como aplicação. Alternativa: `output: 'export'` no `next.config.mjs` publica só a parte institucional como estática, **sem painel, sem leads e sem publicação dinâmica**. |
| MySQL indisponível | Deixe `DATABASE_URL` vazia. O site institucional sobe lendo `src/content`, e `/admin` mostra a tela "Painel ainda não configurado". Nada finge funcionar. |
| Sem acesso SSH | Migrations e seed precisam de terminal. Peça o acesso ao suporte, ou rode os comandos de outra máquina apontando `DATABASE_URL` para o host remoto, se o MySQL aceitar conexão externa. |
| Processo reiniciado com frequência | O limite de taxa vive na memória do processo e zera a cada reinício. Documentado em `SECURITY.md`. |

---

## 14. O que não foi validado aqui

Para não afirmar o que não foi testado:

- Nenhum comando deste guia foi executado na conta Hostinger da LFF.
- A versão de Node, os limites do plano e o comportamento do deploy via Git
  **precisam ser conferidos no hPanel**.
- A captura automatizada de telas com navegador headless (Playwright ou
  Puppeteer) **não foi instalada no servidor**: hospedagem compartilhada
  normalmente não tem as bibliotecas do Chromium. Use o fluxo local descrito em
  `ARCHITECTURE.md` e envie as imagens pela biblioteca de mídia.
