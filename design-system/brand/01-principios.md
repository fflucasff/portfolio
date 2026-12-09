# Princípios de design

Cinco regras que decidem qualquer dúvida de composição na LFF Industries. Quando duas se chocam, vence a que está mais acima.

## 1. Engenharia à vista

A peça mostra a estrutura, não a decora. Grade visível, alinhamento exato, medida em múltiplo de `space-1`, numeração editorial em `label`. Se um elemento não puder ser explicado por um token, ele sai.

**Faça:** um grid de 12 colunas com calha `space-6`, blocos em `radius-none`, divisor em `border-subtle`.
**Não faça:** sombras difusas para fingir profundidade, cartões com borda colorida à esquerda, cantos arredondados em tudo.

## 2. Um lugar verde por tela

`brand` é escasso por desenho — e com um verde ácido isso deixa de ser elegância e vira necessidade. Uma tela tem um CTA primário, um número em `data-lg`, um `shadow-glow`. Tudo o mais é `ink`, `ink-muted` e superfície. Dois verdes competindo significam que nenhum é destaque, e três transformam engenharia em painel gamer.

## 3. Preto, aço e um verde

Obsidian, Carbon, Graphite, Steel Gray, Off White e o Acid Green. Nada mais entra na identidade. As cores de status (`success`, `danger`, `warning`, `info`) existem para interface e **não são a marca**: nunca use o verde institucional para dizer que algo deu certo, nem o teal de sucesso como cor de destaque de uma peça.

## 4. Espaço negativo é conteúdo

Prefira cortar um elemento a apertar o espaçamento. Em peça institucional, no mínimo `space-16` entre seções e `space-10` de margem lateral. Um bloco de texto não passa de 72 caracteres por linha. Quanto mais preto respira, mais o verde vale.

## 5. Nada que pareça template

Antes de publicar, verifique a lista: gradiente roxo-azulado, emoji como ornamento, card com faixa colorida à esquerda, estatística inventada, ícone de robô, foto de aperto de mão, fonte Inter ou Roboto em título, brilho animado, verde em área grande. Qualquer item presente reprova a peça.

## Hierarquia de leitura

A ordem em que a peça é lida define a composição, não o contrário:

1. **Rótulo** (`label`, em `brand-ink` ou `ink-muted`) — onde o leitor está.
2. **Título** (`display-*` ou `h1`) — o que é.
3. **Apoio** (`lead` ou `body`) — por que importa, em no máximo duas linhas.
4. **Prova** (`data-lg`, imagem de produto, logotipo de cliente) — a evidência.
5. **Ação** (um botão `primary`) — o próximo passo.

Uma peça pode omitir níveis, mas nunca invertê-los.

## Decisões já tomadas

| Dúvida | Decisão |
| --- | --- |
| Tema padrão de uma peça nova | Dark |
| Raio padrão de um card | `radius-md` |
| Cor de um botão secundário | `surface-raised` com `border-strong` |
| Texto sobre o verde | `ink-on-brand`, que é obsidian. Nunca branco |
| Símbolo em fundo claro | Preto |
| Fonte de um número | `mono`, estilo `data` ou `data-lg` |
| Gradiente permitido | Só `carbon-850 → carbon-800` em fundo, e `carbon-850 → acid-900` em faixa |
| Imagem sem foto disponível | Bloco `surface-raised` com grade técnica, nunca banco de imagens genérico |
