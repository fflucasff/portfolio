# Product Design System

Base para os produtos tecnológicos da LFF Industries: SaaS, painéis internos, ferramentas de cliente.

Este sistema institucional é a **referência**, não uma camisa de força. Um produto pode ter densidade, raio ou escala tipográfica próprios desde que: use `tokens.css` como origem dos valores, mantenha `brand` como único destaque, mantenha o anel de foco em `focus-ring` e passe nos mesmos pisos de contraste. Uma divergência deliberada é documentada no README do produto, com o motivo.

## Design tokens em código

```css
@import url("https://<url-do-sistema>/project/tokens.css");

.panel {
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}
```

O tema Light **não é um espelho**: `brand-ink` e `focus-ring` escurecem nele, `ink-on-status` inverte e o símbolo passa a ser preto. Use os tokens semânticos e isso acontece sozinho — se você escrever `#B6FF00` direto, o seu Light quebra.

Tema por atributo no elemento raiz:

```html
<html data-theme="dark"> <!-- ou "light" -->
```

Para seguir a preferência do sistema operacional, leia `prefers-color-scheme` uma vez no boot e grave a escolha do usuário; nunca alterne tema em meio a uma interação.

## Espaçamento e grade

Grade de 4px. Densidade padrão: campo com 40px de altura, `space-3` de padding vertical, `space-4` de horizontal. Densidade compacta para tabela e painel: 32px de altura, `space-2`/`space-3`. Nunca use uma terceira densidade no mesmo produto.

Breakpoints: 640px, 900px, 1280px, 1600px. Sidebar colapsa em drawer abaixo de 900px. Tabela vira lista de cards abaixo de 640px.

## Raio

`radius-sm` em campo e badge, `radius-md` em botão e card, `radius-lg` em modal e painel de dashboard, `radius-none` em tabela e grid técnico, `radius-full` em pill e avatar. Não use um raio intermediário.

## Estados interativos

| Estado | Regra |
| --- | --- |
| Repouso | Token base do componente |
| Hover | `brand-hover` em preenchido — que **clareia**, nos dois temas, para `ink-on-brand` continuar legível; `surface-raised` em superfícies; transição de 120ms |
| Foco | Anel sólido de 2px em `focus-ring`, 2px de deslocamento, em cima de qualquer outro estilo. Nunca removido |
| Pressionado | `brand-press` em preenchido; `shadow-inset-line` invertida em superfícies |
| Selecionado | Fundo `brand-subtle`, texto `brand-ink`, fio de 2px em `brand` na borda inicial |
| Desabilitado | `opacity: 0.45`, `cursor: not-allowed`, sem hover, ainda focável quando precisa anunciar o motivo |
| Inválido | Borda `danger`, mensagem em `danger` abaixo com ícone, `aria-invalid="true"` |
| Carregando | Botão mantém largura, troca o rótulo por indicador, `aria-busy="true"` |

Transições de 120ms a 200ms, `cubic-bezier(0.2, 0, 0, 1)`. Respeite `prefers-reduced-motion: reduce` desligando deslocamento e mantendo só opacidade.

## Formulários

Rótulo sempre visível acima do campo, em `body-strong` — nunca placeholder como rótulo. Texto de apoio em `caption` em `ink-muted` abaixo. Erro substitui o texto de apoio, em `danger`, com ícone e palavra, e é anunciado por `aria-describedby`. Campo obrigatório marcado com a palavra "obrigatório" no apoio, não só com asterisco. Agrupe campos relacionados em `fieldset` com `legend` em `h5`.

## Tabelas

Cabeçalho em `label` em `ink-muted` sobre `surface-raised`, fixo na rolagem. Linhas com `border-subtle` embaixo. Números alinhados à direita em `data`. Coluna de ação sempre à direita, largura fixa. Zebra só em tabela com mais de 15 linhas, usando `surface-sunken`. Ordenação indicada por ícone e por `aria-sort`.

## Gráficos

Séries em `chart-1` a `chart-5`, nessa ordem. `chart-1` é o verde da marca no Dark e oliva escuro no Light — é a única cor de gráfico ligada à identidade, e mesmo ela nunca significa "sucesso". Rotule a série diretamente no gráfico; legenda separada é o segundo recurso, não o primeiro. Grade e eixos em `chart-grid`. Nunca distinga séries só por cor: use também rótulo, marcador diferente ou padrão. Eixo de valor começa em zero em gráfico de barra. Toda série tem unidade declarada.

## Camadas e navegação

`z-sticky` para cabeçalho, `z-drawer` para sidebar sobreposta, `z-scrim` + `z-modal` para diálogo, `z-popover` para menu, `z-toast` para notificação. Não crie valores entre as camadas.

Modal: `surface-overlay`, `radius-lg`, `shadow-lg`, `scrim` atrás, foco preso dentro, fechamento por `Esc` e por clique no scrim, foco devolvido ao gatilho.

## Estados de vazio, carregamento e erro

Todo lugar que mostra dado tem três estados escritos antes do desenho: vazio, carregando, erro.

- **Vazio** — ícone em `ink-faint`, título em `h4`, uma linha em `ink-muted` explicando o que aparece ali, e a ação que preenche. Nunca só "Nenhum resultado".
- **Carregando** — esqueleto com a forma do conteúdo final, em `surface-raised`, animação de 1.2s respeitando `prefers-reduced-motion`. Spinner só para espera menor que 1s.
- **Erro** — o que falhou, em linguagem humana, e o que fazer. Sempre com botão de repetir. Código técnico em `code` em `ink-faint`, para o suporte.

## Notificações

Toast em `surface-overlay` com fio de 3px na borda inicial em `success`, `danger`, `warning` ou `info`, texto em `ink`, ícone e palavra de status. **Nenhuma dessas quatro é a cor da marca**: o Acid Green não comunica estado em nenhum lugar do produto. Duração de 5s para informativo; erro não some sozinho. `role="status"` para informativo, `role="alert"` para erro. Máximo de três toasts empilhados.

## Entrega de produto

Um produto novo começa importando `tokens.css` e `bundle.css` e montando a partir dos componentes deste sistema. Só escreva um componente novo quando nenhum existente servir — e então proponha-o de volta para cá.
