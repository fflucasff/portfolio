A LFF Industries é uma empresa brasileira de engenharia de software, sistemas sob medida, produtos SaaS, inteligência artificial, automação, dados e infraestrutura digital, fundada em 2025 por Lucas Figueiredo Fernandes. Este sistema é a fonte única da identidade visual da empresa. Construa a partir dele; não reinvente valores.

**Slogan:** BUILD WHAT COMES NEXT. · **Assinatura institucional:** ENGINEERING. TECHNOLOGY. INNOVATION.

A identidade é **Black & Acid Green**: obsidian como terreno, um único verde ácido como destaque, cinza de aço como apoio. A identidade azul de 2025–2026 está arquivada em `10-historico-identidade-azul.md` e não deve ser usada em peça nova.

## Como usar este sistema

Carregue `project/tokens.css` antes de qualquer folha de estilo sua e depois `project/components/bundle.css`. Nunca escreva um valor literal de cor, espaço, raio ou sombra: use o token. Se um valor não existe aqui, ele não é da marca — peça o token antes de inventá-lo.

Defina o tema no elemento raiz com `data-theme="dark"` ou `data-theme="light"`. **O tema Dark é o padrão da marca** e é o primeiro tema do sistema: toda peça institucional, site, deck e post nasce em Dark. Light serve a documento impresso, contrato, proposta assinada e interface de produto que o cliente pedir clara.

O tema Light **não é um espelho** do Dark. O Acid Green tem luminância 0,815 — ele se comporta como uma cor clara. Sobre o branco ele chega a 1,1:1 e some. Por isso `brand-ink` e `focus-ring` escurecem no Light, e `ink-on-status` inverte. Essas trocas estão nos tokens: use os semânticos e elas acontecem sozinhas.

## Fundamentos de conteúdo

Escreva direto, no presente, na voz ativa. Frase curta. Primeiro o que a empresa faz, depois como.

- Trate o leitor por **você**; fale da empresa como **nós** em contexto comercial e como **LFF Industries** em contexto institucional.
- Escreva o nome sempre como **LFF Industries**, nunca "LFF industries", "lff" ou "Grupo LFF".
- Mantenha o slogan e a assinatura em inglês, em caixa alta, com o ponto final: `BUILD WHAT COMES NEXT.` e `ENGINEERING. TECHNOLOGY. INNOVATION.` Use o estilo `label` para ambos.
- Caixa alta só em rótulos curtos no estilo `label`. Títulos e textos em caixa normal.
- Números: use o estilo `data` ou `data-lg`, sempre com unidade ou contexto ao lado. Nunca apresente um número sem a fonte do dado.
- Nada de emoji em peça institucional, proposta, contrato ou produto. No máximo um por post de rede social, e só quando substitui uma palavra.
- Não prometa resultado, não cite métrica que não foi medida, não use linguagem de coach ("destrave", "escale 10x", "segredo"). Autoridade vem do que foi construído: mostre o sistema, o número real e o cliente real.

Exemplos de voz:

> Sistemas que sustentam operação real. Arquitetura, código e infraestrutura entregues de ponta a ponta.

> Rastreamento ponta a ponta: do clique ao postback, com dado conferido em cada etapa.

Evite: "Transformamos sonhos em realidade digital", "a melhor agência do Brasil", "resultados garantidos".

## Fundamentos visuais

**Cor.** O fundo é `surface-base`; os blocos são `surface` e `surface-raised`. `brand` é **preenchimento** — botão, barra, badge sólido, caixa de seleção marcada. Marca fina — fio de aba ativa, borda de citação, ícone de bloco, divisor de marca — usa `brand-ink`, que escurece no tema Light; `brand` puro em 1 ou 2px sobre branco dá 1,1:1 e some. O verde é a única cor viva da marca e aparece em pouca área: um CTA, uma barra, uma série de gráfico, o símbolo. **Uma peça tem um lugar verde.** Nunca pinte um bloco grande de `brand` com texto por cima sem usar `ink-on-brand` — e `ink-on-brand` é obsidian, nunca branco: branco sobre o verde dá 1,2:1. Texto em `ink`, apoio em `ink-muted`, metadado em `ink-faint` só a partir de 24px ou 19px em peso 600.

**As cores de status não são a marca.** `success` é teal, `danger` é vermelho, `warning` é âmbar, `info` é azul — nenhuma delas é o verde institucional, e o verde institucional nunca significa "deu certo". Essa separação é regra de sistema: identidade e estado funcional não se confundem.

**Tipografia.** Títulos e displays em `display` (Space Grotesk). Texto corrido em `sans` (Manrope). Dado, rótulo, código e numeração editorial em `mono` (IBM Plex Mono). Não misture uma quarta família. Um `display-*` por tela. Rótulo de seção sempre em `label`, acima do título, em `brand-ink` ou `ink-muted`.

**Espaçamento.** Grade de 4px: toda medida é um token `space-*`. Dentro de componentes use `space-2` a `space-6`; entre blocos de uma seção, `space-8`; entre seções, `space-16` ou `space-20`.

**Bordas e raios.** A marca é angular, e ficou mais angular com o rebranding. Use `radius-none` em faixas, tabelas, grids técnicos e blocos de engenharia; `radius-md` em botões e cards; `radius-lg` em modais e painéis; `radius-full` só em pill, avatar e indicador. Separe por `border-subtle` quando o traço é decorativo e por `border-strong` quando ele delimita um controle.

**Sombras.** Profundidade só por `shadow-*`, nunca por borda colorida. `shadow-glow` é o halo verde e é o recurso mais caro do sistema: no máximo um elemento por tela.

**Estados.** Todo controle tem repouso, hover, foco, pressionado e desabilitado. O foco é sempre um anel sólido de 2px em `focus-ring` com 2px de deslocamento — nunca remova o outline sem substituí-lo. O preenchimento de marca **clareia** no hover e no pressionado, nos dois temas, para manter `ink-on-brand` legível. Desabilitado usa `opacity: 0.45` e `cursor: not-allowed`.

**Imagem.** Fotografia cinematográfica, contraste alto, luz dura, o verde como única cor viva na cena. Produto em render ou captura real de tela, nunca mockup com reflexo falso. Nunca use robô humanoide, cérebro de circuito, aperto de mão corporativo ou pessoa sorrindo para laptop.

**Movimento.** Transições de 120ms a 200ms, `cubic-bezier(0.2, 0, 0, 1)`. Entrada por opacidade mais 4px de deslocamento. Nada pulsa, nada gira, nada tem brilho animado.

## Iconografia

Ícones são desenhados à mão em SVG de 24×24, traço de 1.5px, cantos retos, junções em esquadro, grade de 2px — a mesma esquadria do símbolo da marca. Use `currentColor` no traço para herdar `ink`, `ink-muted` ou `brand`. O componente `Icon` do bundle traz o conjunto base; para um ícone novo, siga a mesma grade e adicione-o ao conjunto, nunca importe de uma biblioteca de terceiros no meio de uma peça.

Marcas de logotipo são arquivos em `assets/Logos/` e nunca herdam cor: leia `assets/Logos/README.md` antes de aplicar qualquer uma.

## Componentes

Monte interface com os componentes do bundle antes de escrever HTML novo. Cada componente tem o seu `README.md` com o que o consumidor fornece, quando usar e o que não fazer. Páginas marcadas como showcase (`Social`, `Dashboard`, `Stationery`) são gabaritos de composição, não componentes a importar.

## Seções deste sistema

Leia `01-principios.md` antes de decidir uma composição, `02-identidade-visual.md` antes de aplicar o símbolo, `08-acessibilidade.md` antes de fechar qualquer tela. As demais seções cobrem linguagem gráfica, tom de voz, redes sociais, material corporativo, produto e o histórico da identidade anterior.
