import type { Service } from '@/lib/types'

/**
 * Solucoes da LFF Industries.
 *
 * Nenhum valor comercial aparece aqui. Escopo, prazo e investimento sao
 * definidos na negociacao individual, por decisao de escopo de dezembro de 2026.
 */
export const services: Service[] = [
  {
    slug: 'websites-e-landing-pages',
    nome: 'Websites e landing pages',
    resumo: 'O endereço que faz o cliente confiar antes da primeira mensagem.',
    titulo: 'Antes de chamar, o cliente pesquisa você.',
    intro:
      'Um site da LFF não é um tema comprado com o seu logotipo em cima. É uma página escrita a partir do que a sua empresa faz de diferente, desenhada do zero e publicada com a medição funcionando.',
    problema: [
      'O site atual não diz o que a empresa faz de diferente.',
      'Ninguém sabe quantas pessoas entraram nem quantas chamaram.',
      'O layout veio de template e parece o de todo mundo no mesmo setor.',
      'No celular, o conteúdo quebra ou o contato some.',
    ],
    entregas: [
      'Direção visual apresentada e aprovada antes de programar',
      'Conteúdo escrito junto com você, a partir de uma conversa',
      'Código próprio, sem tema pronto',
      'Domínio, SSL e e-mail configurados',
      'Medição instalada e conferida na versão publicada',
      'Teste em larguras de 375px a 1920px',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Levantamos o objetivo comercial e o que ainda falta decidir.' },
      { titulo: 'Strategy', texto: 'Definimos a estrutura da página e a ordem em que o cliente pensa.' },
      { titulo: 'Design', texto: 'Você aprova a direção visual enquanto mudar ainda é barato.' },
      { titulo: 'Development', texto: 'O progresso fica visível num endereço de teste durante a construção.' },
      { titulo: 'Launch', texto: 'Publicação, conferência da medição e teste em várias larguras.' },
    ],
    tecnologias: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Google Tag Manager'],
    perguntas: [
      {
        pergunta: 'E se eu não gostar do visual?',
        resposta:
          'Você aprova a direção visual antes de qualquer linha de código. Se não estiver bom, ajusta ali, quando mudar ainda é barato, e não depois do site pronto.',
      },
      {
        pergunta: 'Preciso escrever os textos?',
        resposta:
          'Não. A LFF escreve com você a partir de uma conversa. Você revisa e aprova, sem precisar sentar para redigir nada.',
      },
      {
        pergunta: 'Já tenho um site. Vale refazer?',
        resposta:
          'Às vezes não. Se o problema for só um ajuste ou a medição, a LFF diz isso logo na primeira conversa, em vez de vender um site novo.',
      },
    ],
    ctaTexto: 'Conte o seu desafio',
    ordem: 1,
    icone: 'Globe',
  },
  {
    slug: 'software-personalizado',
    nome: 'Software personalizado',
    resumo: 'Para quando a planilha já não dá conta da operação.',
    titulo: 'A planilha funcionou até a operação crescer.',
    intro:
      'Sistema web construído em torno do processo que a sua empresa já tem, e não o contrário. Cadastro, cálculo, documento gerado e acesso por nível.',
    problema: [
      'Dados importantes vivem em planilhas que várias pessoas editam ao mesmo tempo.',
      'O mesmo dado e digitado duas ou três vezes, em lugares diferentes.',
      'Ninguém consegue dizer quem alterou o que, e quando.',
      'Um sistema de prateleira exigiria mudar o processo inteiro da empresa.',
    ],
    entregas: [
      'Modelagem de dados e regras de negócio por escrito',
      'Interface desenhada para o uso diário, não para a demonstração',
      'Controle de acesso por nível e registro de auditoria',
      'Geração de documentos e exportações',
      'Testes automatizados nas regras criticas',
      'Documentação de operação e de manutenção',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Mapeamos o processo real, incluindo as exceções que ninguém documenta.' },
      { titulo: 'Strategy', texto: 'Escrevemos as regras de negócio antes de desenhar qualquer tela.' },
      { titulo: 'Design', texto: 'Protótipo navegavel das telas de uso diário.' },
      { titulo: 'Development', texto: 'Entregas parciais, em ambiente de teste, a cada funcionalidade fechada.' },
      { titulo: 'Evolution', texto: 'Ajustes depois do uso real, que e quando aparece o que faltava.' },
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Node.js', 'MySQL', 'PostgreSQL', 'Prisma'],
    perguntas: [
      {
        pergunta: 'Quanto tempo leva?',
        resposta:
          'Depende do escopo, e o escopo é escrito antes de começar. Você recebe prazo por escrito junto com a proposta, não um número solto na primeira conversa.',
      },
      {
        pergunta: 'O sistema fica comigo?',
        resposta:
          'Sim. O código e a base de dados são seus, e a LFF entrega a documentação necessária para outra equipe assumir se você quiser.',
      },
    ],
    ctaTexto: 'Descrever a operação',
    ordem: 2,
    icone: 'Boxes',
  },
  {
    slug: 'plataformas-saas',
    nome: 'Plataformas SaaS',
    resumo: 'Produto com conta, assinatura e múltiplos clientes no mesmo sistema.',
    titulo: 'Do produto na cabeça ao primeiro cliente pagante.',
    intro:
      'Quando a ideia é vender acesso, e não horas, a arquitetura muda. Conta, permissão, cobrança e limite de uso precisam existir desde a primeira versão.',
    problema: [
      'A ideia existe, mas não há clareza sobre o que entra na primeira versão.',
      'Cobrança, conta e permissão foram deixadas para depois e agora travam tudo.',
      'Cada cliente novo exige trabalho manual de configuração.',
    ],
    entregas: [
      'Recorte da primeira versão, com o que fica para depois escrito',
      'Autenticação, contas e permissões',
      'Isolamento de dados entre clientes',
      'Integração com meio de pagamento',
      'Painel administrativo do produto',
      'Métricas de uso reais, sem número inventado',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Definimos quem paga, por que paga e o que ele precisa ver primeiro.' },
      { titulo: 'Strategy', texto: 'Recorte da primeira versão e arquitetura de contas.' },
      { titulo: 'Design', texto: 'Fluxo de entrada, painel e as telas que sustentam o uso diário.' },
      { titulo: 'Development', texto: 'Construção por fatias funcionais, com ambiente de teste aberto.' },
      { titulo: 'Evolution', texto: 'Instrumentação do uso e ajuste do produto com dado real.' },
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Prisma', 'MySQL', 'Stripe', 'Autenticação própria'],
    perguntas: [
      {
        pergunta: 'A LFF vira sócia do produto?',
        resposta:
          'Não por padrão. O modelo usual é prestação de serviço, com o produto pertencendo a quem contratou. Qualquer arranjo diferente e discutido caso a caso.',
      },
    ],
    ctaTexto: 'Apresentar a ideia',
    ordem: 3,
    icone: 'Layers',
  },
  {
    slug: 'automacao-de-processos',
    nome: 'Automação de processos',
    resumo: 'O trabalho repetido sai da mão de alguém e passa a acontecer sozinho.',
    titulo: 'Ninguém foi contratado para copiar e colar.',
    intro:
      'Tarefa repetida tem padrão, e padrão vira código. A LFF identifica o que pode sair da mão de alguém e constrói a rotina que faz aquilo sozinha, com registro do que aconteceu.',
    problema: [
      'Alguém passa horas por semana movendo dado de um lugar para outro.',
      'Relatório que poderia chegar pronto e montado a mão todo mês.',
      'Erro humano aparece justamente na etapa mais repetitiva.',
      'Quando a pessoa que faz aquilo falta, o processo para.',
    ],
    entregas: [
      'Mapeamento do processo, com o custo de tempo por etapa',
      'Rotina automatizada, com registro de execução',
      'Tratamento de erro e aviso quando algo falha',
      'Painel ou relatório do que foi processado',
      'Documentação para quem opera',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Acompanhamos o processo como ele acontece hoje, com quem faz.' },
      { titulo: 'Strategy', texto: 'Separamos o que vale automatizar do que vale apenas simplificar.' },
      { titulo: 'Development', texto: 'Construção da rotina, com registro e tratamento de falha.' },
      { titulo: 'Launch', texto: 'Período em que a rotina roda junto com o processo manual, para comparar.' },
    ],
    tecnologias: ['Node.js', 'Python', 'APIs REST', 'Webhooks', 'Agendamento'],
    perguntas: [
      {
        pergunta: 'E se a automação falhar?',
        resposta:
          'Toda rotina entregue tem tratamento de erro e aviso. Falha silenciosa é o único desfecho que não pode existir, porque é o que ninguém percebe a tempo.',
      },
    ],
    ctaTexto: 'Mostrar o processo',
    ordem: 4,
    icone: 'Workflow',
  },
  {
    slug: 'inteligencia-artificial',
    nome: 'Inteligência artificial',
    resumo: 'IA onde ela resolve um problema real, e não como enfeite.',
    titulo: 'IA é ferramenta, não argumento de venda.',
    intro:
      'A LFF aplica modelos de linguagem em etapas que hoje dependem de leitura, classificação ou redação repetitiva. Sempre com critério de acerto definido antes, e com a pessoa decidindo no fim.',
    problema: [
      'Alguém le dezenas de mensagens por dia só para classificar e encaminhar.',
      'Documentos chegam em formato livre e precisam virar dado estruturado.',
      'A equipe reescreve o mesmo tipo de texto com pequenas variações.',
    ],
    entregas: [
      'Recorte do que a IA faz e do que continua sendo decisão humana',
      'Critério de acerto definido e medido antes da entrega',
      'Integração com os sistemas que a empresa já usa',
      'Controle de custo por execução',
      'Registro das decisões do modelo, para auditoria',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Identificamos a etapa onde o modelo ganha tempo sem assumir a decisão final.' },
      { titulo: 'Strategy', texto: 'Definimos o critério de acerto e como ele será medido.' },
      { titulo: 'Development', texto: 'Construção, medição contra o critério e ajuste.' },
      { titulo: 'Evolution', texto: 'Acompanhamento do custo e da qualidade com dado de produção.' },
    ],
    tecnologias: ['Modelos de linguagem', 'Node.js', 'Python', 'Validação estruturada'],
    perguntas: [
      {
        pergunta: 'Os meus dados vão para fora?',
        resposta:
          'Isso é decidido no projeto e fica escrito. Quando o dado não pode sair, o recorte muda, e há casos em que a conclusão honesta e não usar modelo externo nenhum.',
      },
    ],
    ctaTexto: 'Avaliar um caso',
    ordem: 5,
    icone: 'BrainCircuit',
  },
  {
    slug: 'tracking-e-dados',
    nome: 'Tracking e inteligência de dados',
    resumo: 'Cada venda chega inteira na plataforma, e o algoritmo aprende com quem compra.',
    titulo: 'Não é o criativo. Não é o público. É o dado.',
    intro:
      'Se a campanha que vendia parou do nada, se o painel da Meta mostra um número e o caixa mostra outro, se ninguém sabe dizer de onde veio a última venda, o problema quase nunca está onde todo mundo procura.',
    problema: [
      'O painel da plataforma e o caixa mostram números diferentes.',
      'A campanha que vendia parou sem mudança nenhuma.',
      'Ninguém sabe de qual anúncio veio a última venda.',
      'A URL não diferencia tipos de venda, e tudo chega como um evento só.',
    ],
    entregas: [
      'API de Conversões da Meta, com deduplicação de eventos',
      'GTM server-side, para parar de depender só do navegador',
      'Postback e atribuição com RedTrack',
      'Eventos separados por tipo de venda quando a URL não diferencia nada',
      'Conferência de cada disparo na versão publicada, não no teste',
      'Documentação do que foi instalado e de como conferir',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Auditoria do que está instalado e do que realmente chega na plataforma.' },
      { titulo: 'Strategy', texto: 'Desenho do plano de eventos e da atribuição.' },
      { titulo: 'Development', texto: 'Implantação, com deduplicação e envio server-side.' },
      { titulo: 'Launch', texto: 'Conferência disparo por disparo na versão publicada.' },
    ],
    tecnologias: ['Google Tag Manager', 'GTM server-side', 'Meta CAPI', 'RedTrack', 'Google Analytics 4'],
    perguntas: [
      {
        pergunta: 'Atende agência que tem cliente final?',
        resposta:
          'Sim. A LFF entra white label: você entrega, a LFF configura e confere. Seu cliente não fica sabendo.',
      },
      {
        pergunta: 'Vou saber de onde vem cada contato?',
        resposta:
          'Esse e exatamente o entregavel. Evento conferido na versão publicada, atribuição de origem e relatório de como ler o que chegou.',
      },
    ],
    ctaTexto: 'Auditar a medição',
    ordem: 6,
    icone: 'Radar',
  },
  {
    slug: 'integracoes-e-apis',
    nome: 'Integrações e APIs',
    resumo: 'Sistemas que não conversavam passam a conversar.',
    titulo: 'O dado já existe. Ele só está no lugar errado.',
    intro:
      'Loja, CRM, ERP, meio de pagamento, planilha e WhatsApp costumam guardar pedacos do mesmo processo. A LFF conecta esses pontos e cuida do que acontece quando um deles falha.',
    problema: [
      'O mesmo dado e digitado em dois sistemas diferentes.',
      'A informação chega atrasada, porque depende de alguém exportar e importar.',
      'Quando a integração falha, ninguém fica sabendo.',
      'O sistema que a empresa usa não tem integração pronta com o resto.',
    ],
    entregas: [
      'Mapeamento dos sistemas e do dado que precisa circular',
      'Integração com tratamento de erro e nova tentativa',
      'Alerta quando algo falha',
      'Registro do que foi sincronizado, para conferência',
      'Documentação técnica da integração',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Levantamento dos sistemas, das credenciais e dos limites de cada API.' },
      { titulo: 'Strategy', texto: 'Definição do fluxo do dado e de quem e a fonte da verdade.' },
      { titulo: 'Development', texto: 'Construção com tratamento de falha e nova tentativa.' },
      { titulo: 'Launch', texto: 'Período de observacao com registro de tudo que circulou.' },
    ],
    tecnologias: ['APIs REST', 'Webhooks', 'Node.js', 'Filas e reprocessamento'],
    perguntas: [
      {
        pergunta: 'E se o sistema não tiver API?',
        resposta:
          'Avaliamos caso a caso. As vezes existe exportação programada, as vezes a conclusão honesta e que o caminho é trocar o sistema, e isso é dito na primeira conversa.',
      },
    ],
    ctaTexto: 'Listar os sistemas',
    ordem: 7,
    icone: 'Network',
  },
  {
    slug: 'infraestrutura-digital',
    nome: 'Infraestrutura digital',
    resumo: 'Domínio, e-mail, SSL, hospedagem e backup resolvidos de uma vez.',
    titulo: 'A parte que só aparece quando quebra.',
    intro:
      'Domínio vencendo, e-mail caindo em spam, certificado expirado, backup que ninguém testou. A LFF organiza essa camada e deixa documentado como ela funciona.',
    problema: [
      'Ninguém sabe quem controla o domínio nem quando ele vence.',
      'E-mail da empresa cai no spam de quem recebe.',
      'Não existe backup, ou existe e nunca foi testado.',
      'O site sai do ar e ninguém sabe por onde começar.',
    ],
    entregas: [
      'Domínio, DNS e SSL organizados e documentados',
      'E-mail profissional com SPF, DKIM e DMARC',
      'Rotina de backup com restauração testada',
      'Monitoramento de disponibilidade',
      'Documento de operação, com acessos e responsáveis',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Inventário do que existe hoje e de quem tem acesso a que.' },
      { titulo: 'Strategy', texto: 'Plano de migração sem interrupção do que está no ar.' },
      { titulo: 'Development', texto: 'Execução em janela combinada, com rollback preparado.' },
      { titulo: 'Evolution', texto: 'Monitoramento e revisão periódica.' },
    ],
    tecnologias: ['DNS', 'SSL', 'Hostinger', 'Cloudflare', 'SPF, DKIM e DMARC'],
    perguntas: [
      {
        pergunta: 'O site sai do ar durante a migração?',
        resposta:
          'O plano é feito para que não saia. A migração acontece em janela combinada, com o ambiente antigo de pe até o novo responder, e com rollback preparado.',
      },
    ],
    ctaTexto: 'Revisar a infraestrutura',
    ordem: 8,
    icone: 'Server',
  },
]
