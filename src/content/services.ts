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
    resumo: 'O endereco que faz o cliente confiar antes da primeira mensagem.',
    titulo: 'Antes de chamar, o cliente pesquisa voce.',
    intro:
      'Um site da LFF nao e um tema comprado com o seu logotipo em cima. E uma pagina escrita a partir do que a sua empresa faz de diferente, desenhada do zero e publicada com a medicao funcionando.',
    problema: [
      'O site atual nao diz o que a empresa faz de diferente.',
      'Ninguem sabe quantas pessoas entraram nem quantas chamaram.',
      'O layout veio de template e parece o de todo mundo no mesmo setor.',
      'No celular, o conteudo quebra ou o contato some.',
    ],
    entregas: [
      'Direcao visual apresentada e aprovada antes de programar',
      'Conteudo escrito junto com voce, a partir de uma conversa',
      'Codigo proprio, sem tema pronto',
      'Dominio, SSL e e-mail configurados',
      'Medicao instalada e conferida na versao publicada',
      'Teste em larguras de 375px a 1920px',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Levantamos o objetivo comercial e o que ainda falta decidir.' },
      { titulo: 'Strategy', texto: 'Definimos a estrutura da pagina e a ordem em que o cliente pensa.' },
      { titulo: 'Design', texto: 'Voce aprova a direcao visual enquanto mudar ainda e barato.' },
      { titulo: 'Development', texto: 'O progresso fica visivel num endereco de teste durante a construcao.' },
      { titulo: 'Launch', texto: 'Publicacao, conferencia da medicao e teste em varias larguras.' },
    ],
    tecnologias: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Google Tag Manager'],
    perguntas: [
      {
        pergunta: 'E se eu nao gostar do visual?',
        resposta:
          'Voce aprova a direcao visual antes de qualquer linha de codigo. Se nao estiver bom, ajusta ali, quando mudar ainda e barato, e nao depois do site pronto.',
      },
      {
        pergunta: 'Preciso escrever os textos?',
        resposta:
          'Nao. A LFF escreve com voce a partir de uma conversa. Voce revisa e aprova, sem precisar sentar para redigir nada.',
      },
      {
        pergunta: 'Ja tenho um site. Vale refazer?',
        resposta:
          'As vezes nao. Se o problema for so um ajuste ou a medicao, a LFF diz isso logo na primeira conversa, em vez de vender um site novo.',
      },
    ],
    ctaTexto: 'Conte o seu desafio',
    ordem: 1,
    icone: 'Globe',
  },
  {
    slug: 'software-personalizado',
    nome: 'Software personalizado',
    resumo: 'Para quando a planilha ja nao da conta da operacao.',
    titulo: 'A planilha funcionou ate a operacao crescer.',
    intro:
      'Sistema web construido em torno do processo que a sua empresa ja tem, e nao o contrario. Cadastro, calculo, documento gerado e acesso por nivel.',
    problema: [
      'Dados importantes vivem em planilhas que varias pessoas editam ao mesmo tempo.',
      'O mesmo dado e digitado duas ou tres vezes, em lugares diferentes.',
      'Ninguem consegue dizer quem alterou o que, e quando.',
      'Um sistema de prateleira exigiria mudar o processo inteiro da empresa.',
    ],
    entregas: [
      'Modelagem de dados e regras de negocio por escrito',
      'Interface desenhada para o uso diario, nao para a demonstracao',
      'Controle de acesso por nivel e registro de auditoria',
      'Geracao de documentos e exportacoes',
      'Testes automatizados nas regras criticas',
      'Documentacao de operacao e de manutencao',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Mapeamos o processo real, incluindo as excecoes que ninguem documenta.' },
      { titulo: 'Strategy', texto: 'Escrevemos as regras de negocio antes de desenhar qualquer tela.' },
      { titulo: 'Design', texto: 'Prototipo navegavel das telas de uso diario.' },
      { titulo: 'Development', texto: 'Entregas parciais, em ambiente de teste, a cada funcionalidade fechada.' },
      { titulo: 'Evolution', texto: 'Ajustes depois do uso real, que e quando aparece o que faltava.' },
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Node.js', 'MySQL', 'PostgreSQL', 'Prisma'],
    perguntas: [
      {
        pergunta: 'Quanto tempo leva?',
        resposta:
          'Depende do escopo, e o escopo e escrito antes de comecar. Voce recebe prazo por escrito junto com a proposta, nao um numero solto na primeira conversa.',
      },
      {
        pergunta: 'O sistema fica comigo?',
        resposta:
          'Sim. O codigo e a base de dados sao seus, e a LFF entrega a documentacao necessaria para outra equipe assumir se voce quiser.',
      },
    ],
    ctaTexto: 'Descrever a operacao',
    ordem: 2,
    icone: 'Boxes',
  },
  {
    slug: 'plataformas-saas',
    nome: 'Plataformas SaaS',
    resumo: 'Produto com conta, assinatura e multiplos clientes no mesmo sistema.',
    titulo: 'Do produto na cabeca ao primeiro cliente pagante.',
    intro:
      'Quando a ideia e vender acesso, e nao horas, a arquitetura muda. Conta, permissao, cobranca e limite de uso precisam existir desde a primeira versao.',
    problema: [
      'A ideia existe, mas nao ha clareza sobre o que entra na primeira versao.',
      'Cobranca, conta e permissao foram deixadas para depois e agora travam tudo.',
      'Cada cliente novo exige trabalho manual de configuracao.',
    ],
    entregas: [
      'Recorte da primeira versao, com o que fica para depois escrito',
      'Autenticacao, contas e permissoes',
      'Isolamento de dados entre clientes',
      'Integracao com meio de pagamento',
      'Painel administrativo do produto',
      'Metricas de uso reais, sem numero inventado',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Definimos quem paga, por que paga e o que ele precisa ver primeiro.' },
      { titulo: 'Strategy', texto: 'Recorte da primeira versao e arquitetura de contas.' },
      { titulo: 'Design', texto: 'Fluxo de entrada, painel e as telas que sustentam o uso diario.' },
      { titulo: 'Development', texto: 'Construcao por fatias funcionais, com ambiente de teste aberto.' },
      { titulo: 'Evolution', texto: 'Instrumentacao do uso e ajuste do produto com dado real.' },
    ],
    tecnologias: ['Next.js', 'TypeScript', 'Prisma', 'MySQL', 'Stripe', 'Autenticacao propria'],
    perguntas: [
      {
        pergunta: 'A LFF vira socia do produto?',
        resposta:
          'Nao por padrao. O modelo usual e prestacao de servico, com o produto pertencendo a quem contratou. Qualquer arranjo diferente e discutido caso a caso.',
      },
    ],
    ctaTexto: 'Apresentar a ideia',
    ordem: 3,
    icone: 'Layers',
  },
  {
    slug: 'automacao-de-processos',
    nome: 'Automacao de processos',
    resumo: 'O trabalho repetido sai da mao de alguem e passa a acontecer sozinho.',
    titulo: 'Ninguem foi contratado para copiar e colar.',
    intro:
      'Tarefa repetida tem padrao, e padrao vira codigo. A LFF identifica o que pode sair da mao de alguem e constroi a rotina que faz aquilo sozinha, com registro do que aconteceu.',
    problema: [
      'Alguem passa horas por semana movendo dado de um lugar para outro.',
      'Relatorio que poderia chegar pronto e montado a mao todo mes.',
      'Erro humano aparece justamente na etapa mais repetitiva.',
      'Quando a pessoa que faz aquilo falta, o processo para.',
    ],
    entregas: [
      'Mapeamento do processo, com o custo de tempo por etapa',
      'Rotina automatizada, com registro de execucao',
      'Tratamento de erro e aviso quando algo falha',
      'Painel ou relatorio do que foi processado',
      'Documentacao para quem opera',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Acompanhamos o processo como ele acontece hoje, com quem faz.' },
      { titulo: 'Strategy', texto: 'Separamos o que vale automatizar do que vale apenas simplificar.' },
      { titulo: 'Development', texto: 'Construcao da rotina, com registro e tratamento de falha.' },
      { titulo: 'Launch', texto: 'Periodo em que a rotina roda junto com o processo manual, para comparar.' },
    ],
    tecnologias: ['Node.js', 'Python', 'APIs REST', 'Webhooks', 'Agendamento'],
    perguntas: [
      {
        pergunta: 'E se a automacao falhar?',
        resposta:
          'Toda rotina entregue tem tratamento de erro e aviso. Falha silenciosa e o unico desfecho que nao pode existir, porque e o que ninguem percebe a tempo.',
      },
    ],
    ctaTexto: 'Mostrar o processo',
    ordem: 4,
    icone: 'Workflow',
  },
  {
    slug: 'inteligencia-artificial',
    nome: 'Inteligencia artificial',
    resumo: 'IA onde ela resolve um problema real, e nao como enfeite.',
    titulo: 'IA e ferramenta, nao argumento de venda.',
    intro:
      'A LFF aplica modelos de linguagem em etapas que hoje dependem de leitura, classificacao ou redacao repetitiva. Sempre com criterio de acerto definido antes, e com a pessoa decidindo no fim.',
    problema: [
      'Alguem le dezenas de mensagens por dia so para classificar e encaminhar.',
      'Documentos chegam em formato livre e precisam virar dado estruturado.',
      'A equipe reescreve o mesmo tipo de texto com pequenas variacoes.',
    ],
    entregas: [
      'Recorte do que a IA faz e do que continua sendo decisao humana',
      'Criterio de acerto definido e medido antes da entrega',
      'Integracao com os sistemas que a empresa ja usa',
      'Controle de custo por execucao',
      'Registro das decisoes do modelo, para auditoria',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Identificamos a etapa onde o modelo ganha tempo sem assumir a decisao final.' },
      { titulo: 'Strategy', texto: 'Definimos o criterio de acerto e como ele sera medido.' },
      { titulo: 'Development', texto: 'Construcao, medicao contra o criterio e ajuste.' },
      { titulo: 'Evolution', texto: 'Acompanhamento do custo e da qualidade com dado de producao.' },
    ],
    tecnologias: ['Modelos de linguagem', 'Node.js', 'Python', 'Validacao estruturada'],
    perguntas: [
      {
        pergunta: 'Os meus dados vao para fora?',
        resposta:
          'Isso e decidido no projeto e fica escrito. Quando o dado nao pode sair, o recorte muda, e ha casos em que a conclusao honesta e nao usar modelo externo nenhum.',
      },
    ],
    ctaTexto: 'Avaliar um caso',
    ordem: 5,
    icone: 'BrainCircuit',
  },
  {
    slug: 'tracking-e-dados',
    nome: 'Tracking e inteligencia de dados',
    resumo: 'Cada venda chega inteira na plataforma, e o algoritmo aprende com quem compra.',
    titulo: 'Nao e o criativo. Nao e o publico. E o dado.',
    intro:
      'Se a campanha que vendia parou do nada, se o painel da Meta mostra um numero e o caixa mostra outro, se ninguem sabe dizer de onde veio a ultima venda, o problema quase nunca esta onde todo mundo procura.',
    problema: [
      'O painel da plataforma e o caixa mostram numeros diferentes.',
      'A campanha que vendia parou sem mudanca nenhuma.',
      'Ninguem sabe de qual anuncio veio a ultima venda.',
      'A URL nao diferencia tipos de venda, e tudo chega como um evento so.',
    ],
    entregas: [
      'API de Conversoes da Meta, com deduplicacao de eventos',
      'GTM server-side, para parar de depender so do navegador',
      'Postback e atribuicao com RedTrack',
      'Eventos separados por tipo de venda quando a URL nao diferencia nada',
      'Conferencia de cada disparo na versao publicada, nao no teste',
      'Documentacao do que foi instalado e de como conferir',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Auditoria do que esta instalado e do que realmente chega na plataforma.' },
      { titulo: 'Strategy', texto: 'Desenho do plano de eventos e da atribuicao.' },
      { titulo: 'Development', texto: 'Implantacao, com deduplicacao e envio server-side.' },
      { titulo: 'Launch', texto: 'Conferencia disparo por disparo na versao publicada.' },
    ],
    tecnologias: ['Google Tag Manager', 'GTM server-side', 'Meta CAPI', 'RedTrack', 'Google Analytics 4'],
    perguntas: [
      {
        pergunta: 'Atende agencia que tem cliente final?',
        resposta:
          'Sim. A LFF entra white label: voce entrega, a LFF configura e confere. Seu cliente nao fica sabendo.',
      },
      {
        pergunta: 'Vou saber de onde vem cada contato?',
        resposta:
          'Esse e exatamente o entregavel. Evento conferido na versao publicada, atribuicao de origem e relatorio de como ler o que chegou.',
      },
    ],
    ctaTexto: 'Auditar a medicao',
    ordem: 6,
    icone: 'Radar',
  },
  {
    slug: 'integracoes-e-apis',
    nome: 'Integracoes e APIs',
    resumo: 'Sistemas que nao conversavam passam a conversar.',
    titulo: 'O dado ja existe. Ele so esta no lugar errado.',
    intro:
      'Loja, CRM, ERP, meio de pagamento, planilha e WhatsApp costumam guardar pedacos do mesmo processo. A LFF conecta esses pontos e cuida do que acontece quando um deles falha.',
    problema: [
      'O mesmo dado e digitado em dois sistemas diferentes.',
      'A informacao chega atrasada, porque depende de alguem exportar e importar.',
      'Quando a integracao falha, ninguem fica sabendo.',
      'O sistema que a empresa usa nao tem integracao pronta com o resto.',
    ],
    entregas: [
      'Mapeamento dos sistemas e do dado que precisa circular',
      'Integracao com tratamento de erro e nova tentativa',
      'Alerta quando algo falha',
      'Registro do que foi sincronizado, para conferencia',
      'Documentacao tecnica da integracao',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Levantamento dos sistemas, das credenciais e dos limites de cada API.' },
      { titulo: 'Strategy', texto: 'Definicao do fluxo do dado e de quem e a fonte da verdade.' },
      { titulo: 'Development', texto: 'Construcao com tratamento de falha e nova tentativa.' },
      { titulo: 'Launch', texto: 'Periodo de observacao com registro de tudo que circulou.' },
    ],
    tecnologias: ['APIs REST', 'Webhooks', 'Node.js', 'Filas e reprocessamento'],
    perguntas: [
      {
        pergunta: 'E se o sistema nao tiver API?',
        resposta:
          'Avaliamos caso a caso. As vezes existe exportacao programada, as vezes a conclusao honesta e que o caminho e trocar o sistema, e isso e dito na primeira conversa.',
      },
    ],
    ctaTexto: 'Listar os sistemas',
    ordem: 7,
    icone: 'Network',
  },
  {
    slug: 'infraestrutura-digital',
    nome: 'Infraestrutura digital',
    resumo: 'Dominio, e-mail, SSL, hospedagem e backup resolvidos de uma vez.',
    titulo: 'A parte que so aparece quando quebra.',
    intro:
      'Dominio vencendo, e-mail caindo em spam, certificado expirado, backup que ninguem testou. A LFF organiza essa camada e deixa documentado como ela funciona.',
    problema: [
      'Ninguem sabe quem controla o dominio nem quando ele vence.',
      'E-mail da empresa cai no spam de quem recebe.',
      'Nao existe backup, ou existe e nunca foi testado.',
      'O site sai do ar e ninguem sabe por onde comecar.',
    ],
    entregas: [
      'Dominio, DNS e SSL organizados e documentados',
      'E-mail profissional com SPF, DKIM e DMARC',
      'Rotina de backup com restauracao testada',
      'Monitoramento de disponibilidade',
      'Documento de operacao, com acessos e responsaveis',
    ],
    processo: [
      { titulo: 'Discovery', texto: 'Inventario do que existe hoje e de quem tem acesso a que.' },
      { titulo: 'Strategy', texto: 'Plano de migracao sem interrupcao do que esta no ar.' },
      { titulo: 'Development', texto: 'Execucao em janela combinada, com rollback preparado.' },
      { titulo: 'Evolution', texto: 'Monitoramento e revisao periodica.' },
    ],
    tecnologias: ['DNS', 'SSL', 'Hostinger', 'Cloudflare', 'SPF, DKIM e DMARC'],
    perguntas: [
      {
        pergunta: 'O site sai do ar durante a migracao?',
        resposta:
          'O plano e feito para que nao saia. A migracao acontece em janela combinada, com o ambiente antigo de pe ate o novo responder, e com rollback preparado.',
      },
    ],
    ctaTexto: 'Revisar a infraestrutura',
    ordem: 8,
    icone: 'Server',
  },
]
