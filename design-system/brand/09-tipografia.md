# Diretrizes tipográficas

Três famílias, vinte estilos. Gerado a partir de `tokens/tokens.json` — se divergir, o token é que vale.

## Famílias

| Token | Pilha | Papel |
| --- | --- | --- |
| `--font-display` | `"Space Grotesk", "Segoe UI", system-ui, sans-serif` | Títulos, displays e wordmark. Space Grotesk 700 é a letra da marca. |
| `--font-sans` | `Manrope, "Segoe UI", system-ui, sans-serif` | Texto corrido, interface e formulário. |
| `--font-mono` | `"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace` | Dado, rótulo em caixa alta, código e numeração editorial. |

Todas são SIL Open Font License 1.1 — livres para uso comercial. Não acrescente uma quarta família.

## Display · `--font-display`

| Estilo | Tamanho | Entrelinha | Peso | Entreletra | Uso |
| --- | --- | --- | --- | --- | --- |
| `display-xl` | 72px | 68px | 700 | -0.03em | Hero de site e capa de deck. So em desktop. |
| `display-lg` | 56px | 56px | 700 | -0.028em | Abertura de secao institucional e capa de carrossel. |
| `display-md` | 44px | 46px | 700 | -0.025em | Hero em tablet; titulo de story. |
| `display-sm` | 34px | 38px | 600 | -0.02em | Hero em mobile; titulo de capa de proposta. |

## Titulos · `--font-display`

| Estilo | Tamanho | Entrelinha | Peso | Entreletra | Uso |
| --- | --- | --- | --- | --- | --- |
| `h1` | 32px | 38px | 600 | -0.02em | Titulo de pagina. Um por tela. |
| `h2` | 26px | 32px | 600 | -0.015em | Titulo de secao. |
| `h3` | 21px | 28px | 600 | -0.01em | Titulo de card e de subsecao. |
| `h4` | 18px | 26px | 600 | — | Titulo de bloco dentro de um card. |
| `h5` | 16px | 22px | 600 | — | Cabecalho de lista e de grupo de formulario. |
| `h6` | 14px | 20px | 600 | — | Menor nivel de titulo. Evite descer abaixo dele. |

## Texto · `--font-sans`

| Estilo | Tamanho | Entrelinha | Peso | Entreletra | Uso |
| --- | --- | --- | --- | --- | --- |
| `lead` | 19px | 30px | 400 | — | Paragrafo de abertura logo abaixo de um display ou h1. |
| `body` | 16px | 26px | 400 | — | Corpo de texto padrao em site, proposta e documento. |
| `body-strong` | 16px | 26px | 600 | — | Enfase dentro do corpo e rotulo de campo. |
| `body-sm` | 14px | 22px | 400 | — | Corpo em interface densa: tabela, sidebar, painel. |
| `caption` | 13px | 18px | 400 | — | Legenda de imagem, texto de apoio de campo, nota de rodape. |
| `micro` | 11px | 16px | 500 | — | Metadado e credito. Nunca em ink-faint. |

## Tecnico · `--font-mono`

| Estilo | Tamanho | Entrelinha | Peso | Entreletra | Uso |
| --- | --- | --- | --- | --- | --- |
| `label` | 11px | 14px | 600 | 0.16em | Rotulo em caixa alta: eyebrow de secao, assinatura institucional, numeracao editorial. |
| `code` | 14px | 22px | 400 | — | Trecho de codigo, nome de token, caminho de arquivo. |
| `data` | 15px | 22px | 500 | 0.01em | Numero em tabela e em linha de dado. Tabular, alinha coluna. |
| `data-lg` | 34px | 38px | 500 | -0.01em | Indicador de desempenho em dashboard e em card de KPI. |

## Como aplicar

`tokens.css` publica uma classe por estilo: `.display-lg`, `.h2`, `.body`, `.label`, `.data-lg`. Use a classe, ou leia o estilo de `tokens/tokens.ts` quando precisar do valor em JS.

No Tailwind os mesmos nomes viram utilitários de tamanho: `text-display-lg`, `text-body-sm`, `text-label` — já com entrelinha, peso e entreletra embutidos.

## Regras

- **Um `display-*` por tela.** É o hero, e só há um hero.
- Rótulo de seção sempre em `label`, acima do título, em `brand-ink` ou `ink-muted`. Caixa alta só aqui.
- Número sempre em `mono`: `data` em tabela e linha, `data-lg` em indicador. Os numerais são tabulares e alinham a coluna.
- Corpo de texto não passa de 72 caracteres por linha.
- Não pule nível de cabeçalho para ajustar tamanho. Se `h3` é grande demais no lugar, o problema é o layout.
- Não trave `line-height`, `letter-spacing` ou `word-spacing` com `!important`: quebra o zoom de 200%.
- `ink-faint` só a partir de 24px, ou 19px em peso 600. Nunca em `caption` ou `micro`.
