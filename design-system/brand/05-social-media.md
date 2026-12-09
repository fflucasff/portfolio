# Social Media Design System

Subsistema para as redes da LFF Industries. Toda peça nasce no tema Dark. O gabarito navegável está em `components/Social/preview.html`.

## Formatos

| Peça | Medida | Área segura |
| --- | --- | --- |
| Carrossel Instagram | 1080 × 1350 | 72px em todos os lados |
| Stories e Reels cover | 1080 × 1920 | 72px laterais, 240px topo, 320px base |
| Post quadrado | 1080 × 1080 | 72px |
| LinkedIn | 1200 × 1500 (feed), 1128 × 191 (capa) | 72px |
| Capa de destaque | 1080 × 1920, exibida em círculo de 161px centrado | só o símbolo, centralizado |
| Foto de perfil | 1080 × 1080, exibida em círculo | símbolo centralizado, 64% da largura |

Escala: a grade social é a grade do sistema multiplicada por 4. `space-6` (24px) vira 96px na arte de 1080px. Tipografia: `display-lg` vira 224px, `h2` vira 104px, `body` vira 64px, `label` vira 44px com o mesmo `letter-spacing`.

## Anatomia fixa de todo quadro

1. **Marca** — símbolo a 72px do topo-esquerda, 88px de lado. Em quadros internos de carrossel, só no primeiro e no último.
2. **Rótulo** — `label` em `brand-ink`, logo abaixo da marca.
3. **Conteúdo** — o bloco que muda por template.
4. **Rodapé** — `@lffindustries` em `micro` em `ink-faint`, canto inferior esquerdo; numeração `01/07` em `label` no canto inferior direito.
5. **Fio de marca** — barra de 8px em `brand` colada na borda esquerda, altura total. Presente em todo quadro, é o que torna o feed reconhecível em miniatura. É o único verde do quadro, salvo o rótulo.

## Os doze templates

| Nº | Template | Formato principal | Composição | Rótulo |
| --- | --- | --- | --- | --- |
| 01 | Founder Story | Carrossel | Retrato em meia-coluna à direita, texto à esquerda, aspas em `display-md` | `FOUNDER` |
| 02 | Brand Announcement | Quadrado | Fundo `surface-base` com faceta diagonal, símbolo grande centralizado, frase única em `display-md` | `ANÚNCIO` |
| 03 | Business Education | Carrossel | Capa com pergunta em `display-lg`; quadros internos numerados `01`…`05`, um conceito por quadro | `EDUCAÇÃO` |
| 04 | Product Showcase | Carrossel | Captura real de tela em `radius-lg` com `shadow-md`, legenda em `body-sm` abaixo | `PRODUTO` |
| 05 | Technical Content | Carrossel | Bloco de código em `mono` sobre `surface-sunken`, com nome do arquivo em `label` no topo | `TÉCNICO` |
| 06 | Case Study | Carrossel | Quadro 1: problema. Quadro 2: arquitetura em diagrama. Quadro 3: três KPIs em `data-lg` | `CASE` |
| 07 | Portfolio | Carrossel | Grade 2×2 de capturas com nome do projeto em `h3` e stack em `label` | `PORTFÓLIO` |
| 08 | Behind the Scenes | Stories | Foto real com faixa `surface-base` de 240px na base para a legenda | `BASTIDORES` |
| 09 | Product Launch | Stories + Quadrado | Contagem ou data em `data-lg`, nome do produto em `display-md`, `shadow-glow` no bloco central | `LANÇAMENTO` |
| 10 | Commercial CTA | Quadrado | Faixa `carbon-850 → acid-900`, proposta em `h2`, botão desenhado em `brand` com `ink-on-brand` | `CONTATO` |
| 11 | Engineering Insights | Carrossel | Diagrama de arquitetura ocupando 70% do quadro, uma afirmação em `h3` embaixo | `ENGENHARIA` |
| 12 | Company Updates | Quadrado | Lista de até três itens com marcador quadrado de 16px em `brand` | `UPDATE` |

Cada template mantém o fio de marca, a posição do rótulo e a posição do rodapé. O que muda é o bloco de conteúdo.

## Regras de carrossel

Primeiro quadro: só rótulo, título e marca — sem corpo de texto. Último quadro: CTA único, em `brand`, com uma única ação. Máximo de 7 quadros. Um conceito por quadro. O número do quadro sempre no mesmo canto.

## Regras de legenda

Primeira linha é a frase que segura a leitura, com até 80 caracteres. Quebre o texto em parágrafos de até três linhas. Hashtags no fim, no máximo cinco, todas em minúsculas e específicas (`#engenhariadesoftware`, não `#tech`). Sem emoji decorativo.

## Reprovado em rede social

Fundo branco. Fundo inteiro em verde. Texto em caixa alta no corpo. Mais de uma família de fonte por quadro. Foto de banco de imagens. Print de conversa como prova. Métrica sem fonte. Mais de um CTA por carrossel. Marca d'água de aplicativo de edição.
