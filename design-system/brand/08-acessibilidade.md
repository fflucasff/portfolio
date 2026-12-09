# Acessibilidade

Piso obrigatório: **WCAG 2.1 nível AA**, nos dois temas. Toda combinação documentada neste sistema foi medida depois do rebranding; nenhuma falha.

## Contraste

| Tipo de elemento | Mínimo |
| --- | --- |
| Texto até 23px em peso normal | 4.5:1 |
| Texto a partir de 24px, ou 19px em peso 600+ | 3:1 |
| Borda de controle, anel de foco, ícone que carrega significado, série de gráfico | 3:1 |
| Elemento decorativo (`border-subtle`, grade técnica, textura) | sem mínimo, e nunca carrega significado sozinho |

Pares já validados nos dois temas: `ink`, `ink-muted` e `brand-ink` sobre `surface`, `surface-base`, `surface-raised`, `surface-sunken` e `surface-overlay`; `ink-on-brand` sobre `brand`, `brand-hover` e `brand-press`; `ink-on-status` sobre `success`, `danger`, `warning` e `info`; cada status sobre `surface`, `surface-raised` e sobre o seu `*-subtle`; `border-strong` e `focus-ring` sobre todas as superfícies; `chart-1` a `chart-5` sobre `surface`, `surface-raised` e `surface-overlay`.

`ink-faint` fica abaixo de 4.5:1 por desenho: use-o só a partir de 24px, ou 19px em peso 600, ou como marca de interface. Nunca em corpo de texto e nunca em rótulo de 11px.

## O Acid Green é uma cor clara

Esta é a regra que mais pega quem vem do sistema antigo. `#B6FF00` tem luminância 0,815 — ele se comporta como o branco.

| Combinação | Contraste | Veredito |
| --- | --- | --- |
| Acid Green sobre Obsidian `#080808` | 16,5:1 | Texto, ícone, qualquer coisa |
| Obsidian sobre Acid Green | 16,5:1 | A cor de texto correta sobre o verde |
| **Branco sobre Acid Green** | **1,2:1** | **Nunca** |
| **Acid Green sobre Off White** | **1,1:1** | **Nunca** |
| Steel Gray sobre Off White | 3,4:1 | Só a partir de 24px |

Daí três regras que o sistema já aplica sozinho se você usar os tokens: `ink-on-brand` é obsidian, nunca branco; `brand-ink` escurece para `#456000` no tema Light; o símbolo em fundo claro é preto, não verde.

## Cor não é a única informação

- Status sempre traz **palavra e ícone** além da cor: "Erro", "Sucesso", "Atenção".
- **As cores de status são independentes da marca.** `success` é teal, não verde: além de não disputar leitura com o Acid Green, sai do eixo vermelho-verde e continua distinguível de `danger` em protanopia e deuteranopia.
- As cinco cores de gráfico formam uma escada de luminosidade com pelo menos 1,3× entre degraus vizinhos nos dois temas. Ainda assim, rotule a série diretamente.
- Link dentro de texto corrido é sublinhado, não só colorido.
- Campo inválido tem borda, ícone e mensagem — não só borda vermelha.

## Teclado

Tudo que o mouse alcança, o teclado alcança. Ordem de foco segue a ordem visual. Nada de `tabindex` positivo. Anel de foco em `focus-ring`, 2px sólidos com 2px de deslocamento, visível sobre toda superfície dos dois temas; use `:focus-visible` para não mostrá-lo no clique de mouse, mas nunca `outline: none` sem substituto. Modal e drawer prendem o foco e o devolvem ao gatilho ao fechar. Link "Pular para o conteúdo" como primeiro elemento focável de toda página.

## Leitores de tela

HTML semântico primeiro: `button`, `a`, `nav`, `main`, `table`, `label`. ARIA só quando o elemento nativo não existe. Um `h1` por página e hierarquia de títulos sem pular nível. Imagem decorativa com `alt=""`; imagem informativa com alt que descreve a informação, não o arquivo. Símbolo: `alt="LFF Industries"`. Ícone sozinho em botão recebe `aria-label`. Região que muda sozinha usa `aria-live` apropriado.

## Alvos e movimento

Alvo de toque com no mínimo 44 × 44px, ou 24 × 24px com `space-2` de folga ao redor. Respeite `prefers-reduced-motion: reduce`: remova deslocamento, paralaxe e animação de esqueleto, mantenha transição de opacidade. Nada pisca mais de três vezes por segundo — o que vale duplamente para um verde de luminância alta.

## Texto

Zoom até 200% sem perda de conteúdo ou função. Layout funciona a 320px de largura sem rolagem horizontal. Não trave `line-height`, `letter-spacing` ou `word-spacing` com `!important`. Não use texto dentro de imagem, exceto no logotipo.

## Verificação antes de publicar

1. Navegue a tela inteira só com Tab, Shift+Tab, Enter, Espaço e setas.
2. Ligue o tema Light e confira a mesma tela — é onde o verde quebra.
3. Converta a tela para escala de cinza: toda distinção ainda se lê?
4. Dê zoom de 200%.
5. Rode um verificador automático (axe ou equivalente) e resolva tudo que for crítico ou sério.

## Tema de alto contraste

Ainda não existe neste sistema. Quando for pedido, ele entra como um **tema adicional** ao lado de Dark e Light — nunca como recoloração dos temas da marca — com todo texto em 7:1 sobre o fundo declarado na nota do token (4.5:1 para texto a partir de 24px) e superfícies separadas por borda de 3:1, não por tom.
