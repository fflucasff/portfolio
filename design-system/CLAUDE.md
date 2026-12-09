# LFF Industries — Design System 2.0

Este pacote é a fonte única da identidade visual da LFF Industries. Construa a partir dele; não reinvente valores.

## Antes de escrever qualquer interface

1. Leia `brand/00-brand-book.md` — é o brand book e traz as regras de uso.
2. Leia `brand/02-identidade-visual.md` antes de aplicar a logo.
3. Leia `brand/08-acessibilidade.md` antes de fechar uma tela.
4. Consulte o `README.md` do componente antes de usá-lo. Cada um diz o que o consumidor fornece, quando usar e o que não fazer.

## Ordem de carregamento

`tokens/tokens.css` → `components/bundle.css` → o seu CSS. Nunca inverta.

## Regras duras

- **Nunca escreva um valor literal** de cor, espaço, raio, sombra ou z-index. Use a variável CSS (`var(--surface)`, `var(--space-6)`). Se o valor não existe nos tokens, ele não é da marca: pergunte antes de inventar.
- **Texto sobre o verde é `ink-on-brand`**, que é obsidian. Branco sobre `#B6FF00` dá 1,2:1 e reprova.
- **Em fundo claro o símbolo é preto** (`lff-simbolo-preto.svg`). O verde sobre `#F5F5F5` dá 1,1:1.
- **Status não é marca.** `success` é teal, `danger` vermelho, `warning` âmbar, `info` azul. O Acid Green nunca comunica estado.
- **Um lugar verde por tela.** Um CTA primário, ou um número em destaque, ou um `shadow-glow` — não os três.
- **O anel de foco nunca sai.** `focus-ring`, 2px sólidos, 2px de deslocamento. Use `:focus-visible`, nunca `outline: none` sem substituto.
- **Todo controle tem cinco estados**: repouso, hover, foco, pressionado, desabilitado. O preenchimento de marca clareia no hover e no pressionado, nos dois temas.
- **Toda área de dado tem três estados escritos antes do desenho**: vazio, carregando, erro. Use `EmptyState`, `Skeleton` e uma tela de erro com botão de repetir.
- **Nenhum número sem fonte.** `Stat` tem a prop `note` justamente para isso.

## Antes de criar um componente novo

Os 28 que existem estão em `components/`. Só escreva um novo quando nenhum servir — e aí siga a mesma anatomia: rótulo visível, estados completos, semântica HTML real (`button`, `a`, `label`), 4.5:1 de contraste.

## O que não fazer

Gradiente roxo ou azul. Emoji como ornamento. Card com faixa colorida à esquerda. Fonte Inter ou Roboto em título. Brilho animado. Verde em área grande. Métrica inventada. Ícone de biblioteca de terceiros misturado ao conjunto base.

## Tom de voz

Direto, presente, voz ativa, frase curta. Sem promessa de resultado, sem linguagem de coach, sem emoji em peça institucional. `brand/04-tom-de-voz.md` tem os exemplos.
