# Identidade visual e aplicação do símbolo

O símbolo oficial da LFF Industries é o do website, refinado. Os arquivos estão em `assets/Logos/`, em SVG. **Não redesenhe, não recolora fora das versões previstas, não reconstrua em código.** Toda aplicação parte do arquivo.

## A construção

O símbolo são **dois colchetes em L entrelaçados**: um L maior encostado no topo e na esquerda, e um L menor girado 180°, encostado na direita e na base. Eles não se tocam.

A geometria vive numa caixa de 100 × 100, com três medidas:

| Medida | Valor | O que é |
| --- | --- | --- |
| Traço | 22 | A espessura das quatro barras. Igual em todas |
| Canal | 18 | Os dois vãos internos entre os colchetes |
| Recuo | 10 | A folga da ponta do pé do L e a sobra da haste direita |

O L maior ocupa x 0–68 e y 0–90. O L menor ocupa x 40–100 e y 28–100. Nenhuma barra sai da caixa, e a caixa é exatamente quadrada: o símbolo centraliza sozinho em favicon e em avatar.

## O que mudou do arquivo do site

O desenho é o mesmo. O que foi corrigido:

- O braço superior era mais fino que as outras três barras (19,6 contra 21,6). Agora as quatro têm 22.
- Os dois canais internos mediam 17,6 e 19,6. Agora medem 18 os dois.
- As folgas mediam 7,4 e 7,8. Agora medem 10 as duas.
- A caixa era 100 × 98. Agora é 100 × 100.
- O arquivo era bitmap de 47 × 41 px. Agora é vetor.

Cada valor novo está a menos de um pixel da medida tirada do original.

## Os elementos da marca

| Elemento | O que é | Onde usar |
| --- | --- | --- |
| **Símbolo** | Os dois colchetes | Avatar, favicon, selo, carimbo em peça grande |
| **Assinatura horizontal** | Símbolo à esquerda, LFF INDUSTRIES à direita | Cabeçalho de site, rodapé de documento, assinatura de e-mail |
| **Assinatura vertical** | Símbolo acima, nome abaixo, centralizados | Perfil de rede social, capa de deck, cartão de visita |
| **Wordmark** | Apenas LFF INDUSTRIES, em Space Grotesk 700, entreletra 0,1em | Marca d'água, rodapé reduzido, carimbo de vídeo |

Na assinatura horizontal: símbolo a 96, vão de 30, palavra a 40. A assinatura institucional `ENGINEERING. TECHNOLOGY. INNOVATION.` vem abaixo do nome, em `label`, e é **texto editável** — não faz parte do arquivo.

## Cor do símbolo

| Fundo | Versão | Arquivo |
| --- | --- | --- |
| Obsidian, Carbon, Graphite | Acid Green | `lff-simbolo-acid.svg` |
| Obsidian, sobre foto escura | Off White | `lff-simbolo-branco.svg` |
| Off White, branco, papel | **Preto** | `lff-simbolo-preto.svg` |
| Acid Green chapado | Preto | `lff-simbolo-preto.svg` |

**Em fundo claro o símbolo é preto, nunca verde.** O Acid Green sobre `#F5F5F5` dá 1,1:1 — some. Essa não é uma preferência estética, é o motivo de existir a versão preta.

## Área de proteção e tamanho mínimo

A área livre em todos os lados é igual à **espessura do traço**, ou seja um quarto da altura do símbolo. Nenhum texto, borda, foto ou outro logotipo entra nessa faixa.

- Símbolo isolado: mínimo **16px** em tela, **6mm** em impressão. Ele foi afinado justamente para aguentar 16px.
- Assinatura horizontal: mínimo **120px** de largura em tela, **32mm** em impressão.
- Assinatura vertical: mínimo **88px** de largura em tela, **24mm** em impressão.

## Usos proibidos

Não altere a proporção. Não gire. Não troque o verde por outra cor fora da tabela acima. Não aplique sombra, contorno, bisel, gradiente ou efeito 3D. Não coloque o símbolo dentro de uma forma que não seja um quadrado ou um círculo de avatar. Não feche o canal entre os dois colchetes. Não use o símbolo como marcador de lista. Não anime a entrada com brilho pulsante. Não misture o símbolo com o de um cliente sem um divisor `border-strong` de 1px e `space-6` entre os dois. Não recrie o símbolo em código: use o arquivo.

## Em interface

O símbolo é `<img>` e não herda cor. Jamais aplique `currentColor`, `filter` ou `mix-blend-mode` sobre ele para adaptá-lo a um fundo — escolha o arquivo certo na tabela acima. `alt` é sempre `LFF Industries`.
