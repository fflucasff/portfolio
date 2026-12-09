# Corporate Design System

Padrões para material comercial, jurídico e institucional. O gabarito navegável está em `components/Stationery/preview.html`.

## Regra de tema

Peça para tela nasce em Dark. **Documento que será impresso ou assinado nasce em Light**: proposta, orçamento, contrato, relatório. Capa e contracapa podem ser Dark; o miolo é Light, para economia de tinta e legibilidade em papel.

## Proposta comercial e orçamento

Estrutura fixa, nessa ordem:

1. **Capa** — Dark. Assinatura vertical no topo, título do projeto em `display-sm`, nome do cliente em `h4` em `ink-muted`, data em `label`. Faceta diagonal em `surface` no canto inferior.
2. **Contexto** — o problema do cliente nas palavras dele, em `lead`.
3. **Escopo** — lista numerada com `label` para o número e `body` para o item. O que está incluído e, explicitamente, **o que não está**.
4. **Arquitetura** — um diagrama. Toda proposta técnica da LFF Industries tem um diagrama.
5. **Entregáveis** — tabela: entregável, formato, responsável.
6. **Prazo** — tabela de fases com semanas, não datas, até a assinatura.
7. **Investimento** — valor em `data-lg`, condição de pagamento em `body-sm`, validade da proposta em `caption`.
8. **Próximo passo** — uma frase e um meio de contato.
9. **Rodapé institucional** — logotipo tipográfico, CNPJ, site, e-mail, em `micro` em `ink-faint`.

Margens de 24mm, texto em `body` a 11pt impresso, títulos em `display`. Numeração de página em `label` no canto inferior externo.

## Contrato e documento jurídico

Light, sem elementos gráficos além do cabeçalho e do rodapé. Assinatura horizontal no cabeçalho da primeira página; nas demais, apenas o logotipo tipográfico em `micro`. Cláusulas numeradas em `h5`, texto em `body`, tabelas com `border-subtle`. Campo de assinatura: linha de 0.5pt em `ink`, nome e CPF/CNPJ em `caption` abaixo. Nunca use `brand` em contrato — e o símbolo em documento impresso é sempre o preto.

## Apresentação comercial e pitch deck

16:9, 1920 × 1080, Dark. Um conceito por slide. Título em `h1`, no máximo três linhas de `body` por slide. Numeração em `label` no canto inferior direito. Slide de dado: um único `data-lg` por slide, com a fonte em `caption` abaixo. Slide de arquitetura: diagrama ocupando 70% da área. Slide de encerramento: assinatura vertical centralizada sobre `surface-base` com o slogan em `label`.

## Relatório

Light no miolo. Sumário executivo de no máximo meia página na abertura, com três KPIs em `data-lg`. Gráficos usam `chart-1` a `chart-5`, sempre com rótulo direto na série. Tabelas com cabeçalho em `surface-raised` e linhas alternadas em `surface-sunken`.

## Portfólio

Um projeto por página dupla: à esquerda problema, stack e papel da LFF Industries; à direita captura de tela em `radius-lg`. Métricas só quando medidas e com fonte declarada.

## Cartão de visita

85 × 55mm. Frente Dark: símbolo em Acid Green centralizado a 20mm, nada mais. Verso Dark: nome em `h5`, cargo em `label` em `brand-ink`, e-mail, telefone e site em `body-sm` em `ink-muted`, assinatura horizontal reduzida no rodapé. Impressão sugerida: papel preto fosco com o símbolo em verniz localizado ou em serigrafia Pantone 389 C, o equivalente mais próximo do Acid Green em impresso.

## Assinatura de e-mail

Largura fixa de 480px, fundo transparente, texto em `sans` com fallbacks de sistema — cliente de e-mail não carrega fonte externa. Assinatura horizontal a 160px de largura à esquerda, fio vertical de 1px em `border-subtle` com `space-4` de cada lado, e à direita: nome em 15px/600, cargo em 12px em `#595959`, e-mail e site em 12px com link em `#456000` — o verde escuro, porque o fundo da assinatura é claro. Sem imagem de rodapé, sem citação, sem aviso de confidencialidade de dez linhas, sem ícone de rede social colorido.

## WhatsApp Business

Foto de perfil: símbolo em Acid Green centralizado sobre Obsidian. Capa: assinatura horizontal à esquerda sobre a faceta diagonal. Nome do perfil: `LFF Industries`. Descrição: uma frase com o que a empresa faz, sem emoji. Catálogo: cada serviço com capa 1080 × 1080 no template 12 e descrição em até três linhas. Mensagem de ausência e saudação em tom direto, sem exclamação múltipla.

## Site institucional e landing page

Dark. Hero com `display-xl` em desktop e `display-sm` em mobile, `lead` abaixo em no máximo duas linhas, um botão primário e um secundário. Blocos de serviço em grade de 3 colunas com `ServiceBlock`. Prova social em `Testimonial` e `CaseStudy`, nunca em logotipos de clientes sem autorização. Rodapé em `surface-sunken` com a assinatura vertical, mapa do site em `body-sm` e a assinatura institucional em `label`.

Landing page de campanha segue a mesma identidade, com uma única ação na página e nenhum menu de navegação.
