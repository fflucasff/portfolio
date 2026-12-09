# Linguagem gráfica

O repertório visual da LFF Industries além do logotipo. Tudo aqui é construído com tokens.

## Grade

Layout em 12 colunas, calha `space-6`, margem lateral `space-10` em desktop e `space-4` em mobile. Largura máxima de conteúdo: 1280px. Largura máxima de texto corrido: 72 caracteres.

A grade não é só estrutura, é ornamento: exponha-a. Um grid técnico de linhas `border-subtle` a cada `space-6`, ou um campo de pontos de 1px no mesmo passo, atrás de um bloco de destaque, é a textura padrão da marca.

## Formas

| Forma | Construção | Significado |
| --- | --- | --- |
| **Bloco** | Retângulo `radius-none` ou `radius-md`, em `surface` ou `surface-raised` | Unidade de conteúdo |
| **Chanfro** | Canto superior direito ou inferior esquerdo cortado a 45° na medida de `space-3` | Marca de peça técnica: capa, card de serviço, faixa |
| **Fio** | Linha de 1px em `border-subtle`; 2px em `brand` quando marca o início de uma seção | Divisão e eixo |
| **Colchete** | Um canto em esquadria de 1.5px em `brand`, eco do símbolo | Marca de canto em peça, numeração, abertura de bloco |
| **Diagonal** | Faceta a 22° ou 45° em `surface` sobre `surface-base` | Profundidade do fundo, sem gradiente |

Use no máximo duas dessas formas na mesma peça.

## Gradientes permitidos

Só três, e nenhum outro:

1. **Fundo institucional** — `carbon-850` a `carbon-800`, linear, 160°. Quase imperceptível; separa o terreno do bloco.
2. **Faixa profunda** — `carbon-850` a `acid-900`, linear, 90°. Para rodapé de peça, capa de deck e faixa de CTA.
3. **Traço de energia** — `acid-800` a `acid-400`, linear, no sentido do traço. Só em fio, colchete ou borda de 1 a 3px, **nunca em área preenchida**.

Gradiente roxo, azul, laranja ou arco-íris está proibido. Gradiente de verde em área grande também: o Acid Green é chapado.

## Textura e profundidade

- `shadow-inset-line` no topo de uma superfície dá um fio de luz. Use em cabeçalho fixo, card de destaque e faixa.
- Ruído: no máximo 3% de opacidade, monocromático, em fundo de peça grande impressa.
- `shadow-glow` é o halo verde. Um por tela, no elemento que o olho deve encontrar primeiro.

## Fotografia e render

Enquadramento cinematográfico, proporção 16:9 ou 21:9 em peça institucional e 4:5 em rede social. Luz dura, uma fonte, sombra definida. Dessature a cena e deixe o verde como única cor viva: aplique `brand` com `mix-blend-mode: screen` a 15% no máximo sobre a área escura, nunca sobre rosto.

Produto sempre em captura real de interface, com o tema Dark ligado, dentro de um bloco `radius-lg` com `border-subtle` e `shadow-md`. Nada de mockup de notebook flutuando em reflexo.

## Diagramas

Diagramas são a linguagem natural da empresa: use-os em vez de ilustração. Caixas `radius-sm` em `surface-raised` com `border-strong`, texto em `body-sm`, conectores de 1.5px em `ink-faint` com seta em esquadro. Destaque um único nó em `brand-subtle` com `brand-border`. Rotule cada conector — um diagrama sem rótulo de aresta é decoração.

## Numeração editorial

Seções e itens recebem número em `label`, em `brand-ink`, com dois dígitos e um fio de `space-4` depois: `01 ——— Arquitetura`. Em carrossel, o número vai no canto superior esquerdo, sempre na mesma posição em todos os quadros.

## O que não existe nesta marca

Ilustração flat de pessoas, isométrico colorido, blob orgânico, partícula conectada por linha, fundo de "rede neural", ícone de robô, hexágono de tecnologia, circuito impresso como papel de parede, glassmorphism, neon rosa, fundo inteiro em verde.
