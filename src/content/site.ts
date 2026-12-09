import type { FaqItem, Product, SiteSettings, Stat } from '@/lib/types'

export const siteSettings: SiteSettings = {
  empresaNome: 'LFF Industries',
  slogan: 'Build what comes next.',
  assinatura: 'Engineering. Technology. Innovation.',
  descricao:
    'Engenharia de software, automação e inteligência aplicadas aos negócios. A LFF Industries constrói websites, sistemas, plataformas e medição para empresas que precisam de tecnologia própria.',
  email: 'lff.industries@gmail.com',
  whatsapp: '5535991623621',
  whatsappTexto: 'Olá, vim pelo site da LFF Industries e quero conversar sobre um projeto.',
  cidade: 'Santa Rita do Sapucaí',
  estado: 'MG',
  pais: 'BR',
  fundadaEm: '2025',
  github: 'https://github.com/fflucasff',
  linkedin: 'https://linkedin.com/in/lucasff-dev',
  seoTitle: 'LFF Industries | Engenharia de software, automação e IA',
  seoDescription:
    'Websites, sistemas sob medida, automação, inteligência artificial e tracking. A LFF Industries constrói tecnologia própria para empresas em crescimento.',
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lffindustries.com'

export function whatsappUrl(texto?: string): string {
  const mensagem = texto ?? siteSettings.whatsappTexto
  return `https://wa.me/${siteSettings.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

/**
 * Indicadores de autoridade.
 *
 * Referem-se a experiencia profissional acumulada do fundador, incluindo
 * projetos e operacoes privadas sujeitos a confidencialidade. Nao sao numeros
 * da LFF Industries como empresa, e a nota de cada indicador diz isso.
 */
export const stats: Stat[] = [
  {
    chave: 'projetos',
    prefixo: '',
    valor: '100',
    sufixo: '+',
    titulo: 'Projetos desenvolvidos',
    descricao:
      'Experiência profissional acumulada do fundador, dentro e fora da LFF Industries, incluindo operações privadas sob confidencialidade.',
    ordem: 1,
    visivel: true,
  },
  {
    chave: 'faturamento',
    prefixo: '',
    valor: '6+',
    sufixo: ' dígitos',
    titulo: 'Em faturamento rastreado',
    descricao:
      'Volume somado de operações de mídia medidas e atribuídas pelo fundador, em BRL e USD. Não e faturamento da LFF Industries.',
    ordem: 2,
    visivel: true,
  },
  {
    chave: 'codigo',
    prefixo: '',
    valor: '100',
    sufixo: '%',
    titulo: 'Código próprio',
    descricao: 'Nenhum projeto entregue sobre tema comprado ou construtor visual.',
    ordem: 3,
    visivel: true,
  },
  {
    chave: 'escopo',
    prefixo: '',
    valor: 'Por escrito',
    sufixo: '',
    titulo: 'Antes de começar',
    descricao: 'Escopo, prazo e investimento definidos e registrados antes da primeira linha de código.',
    ordem: 4,
    visivel: true,
  },
]

export const faq: FaqItem[] = [
  {
    pergunta: 'Quanto custa um projeto?',
    resposta:
      'Não há tabela. Cada projeto tem escopo, complexidade e requisitos diferentes, e um número solto antes de entender o problema costuma estar errado nas duas direções. Você recebe uma proposta personalizada, com escopo, prazo e investimento por escrito, antes de começar.',
  },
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
    pergunta: 'Quanto tempo leva?',
    resposta:
      'Depende do escopo. O prazo e definido por escrito na proposta, antes do início, e acompanhado durante a construção num endereço de teste que fica visível para você.',
  },
  {
    pergunta: 'Vou saber de onde vem os meus clientes?',
    resposta:
      'Sim. Todo site sai com a medição configurada e conferida no ar: você sabe quantas pessoas entraram e quantas chamaram no WhatsApp.',
  },
  {
    pergunta: 'Já tenho um site. Vale refazer?',
    resposta:
      'Às vezes não. Se o problema for só um ajuste ou a medição, a LFF diz isso logo na primeira conversa, em vez de vender um site novo.',
  },
  {
    pergunta: 'A LFF atende agência?',
    resposta:
      'Sim, em white label, principalmente em tracking e desenvolvimento. Você entrega para o seu cliente, a LFF constrói e confere nos bastidores.',
  },
  {
    pergunta: 'O código fica comigo?',
    resposta:
      'Sim. O código e a base de dados do projeto são de quem contratou, com a documentação necessária para outra equipe assumir.',
  },
]

export const metodologia = [
  {
    chave: 'discovery',
    titulo: 'Discovery',
    texto:
      'Você conta o objetivo comercial e a LFF levanta o que ainda falta decidir. Nesta etapa aparece se o que você precisa e mesmo o que você pediu.',
  },
  {
    chave: 'strategy',
    titulo: 'Strategy',
    texto:
      'Escopo, prazo e investimento por escrito. O que fica de fora é listado com a mesma clareza do que entra.',
  },
  {
    chave: 'design',
    titulo: 'Design',
    texto:
      'A direção visual e aprovada antes de programar, enquanto mudar ainda é barato.',
  },
  {
    chave: 'development',
    titulo: 'Development',
    texto:
      'Construção com o progresso visível num endereço de teste, e não em apresentação de slide.',
  },
  {
    chave: 'launch',
    titulo: 'Launch & Evolution',
    texto:
      'Publicação, teste em várias larguras, conferência da medição no ar e acompanhamento depois do uso real.',
  },
]

export const fundador = {
  nome: 'Lucas Figueiredo Fernandes',
  cargo: 'Fundador e CEO',
  retrato: '/img/fundador.jpg',
  retratoAlt: 'Retrato de Lucas Figueiredo Fernandes',
  paragrafos: [
    'Lucas Figueiredo Fernandes fundou a LFF Industries em Santa Rita do Sapucaí, no Sul de Minas, para entregar tecnologia aplicada a problemas comerciais e operacionais de empresas.',
    'Antes da LFF, trabalhou com tracking e performance em operações de mídia digital. É dali que vem o cuidado com medição: um projeto da LFF não e entregue sem saber de onde vem cada contato.',
    'Quando o projeto pede, a LFF reúne colaboradores contratados por projeto, em design, conteúdo e desenvolvimento, para ganhar prazo sem perder o padrão de entrega.',
    'Todo projeto tem o fundador envolvido do primeiro contato à publicação. Na prática isso significa conversa direta, escopo escrito antes de qualquer linha de código e, se o que você precisa não for o que você pediu, isso é dito logo no começo.',
  ],
}

/**
 * LFF Labs.
 *
 * So entram produtos que existem e cujo estagio pode ser verificado. Produtos
 * citados no briefing sem informacao confirmada (Aristeu, LFF GovTech Radar)
 * ficam fora ate que o fundador cadastre os dados reais pelo painel.
 */
export const products: Product[] = [
  {
    slug: 'donna',
    nome: 'Donna',
    tagline: 'Secretária virtual para quem trabalha por conta própria.',
    descricao:
      'Plataforma de organização de rotina com cadastro, autenticação e painel em produção. A arquitetura está preparada para automações.',
    problema: 'Profissionais autônomos organizam agenda e tarefas sem ferramenta própria.',
    publico: 'Profissionais autônomos e pequenos prestadores de serviço.',
    estagio: 'beta',
    url: 'https://donna-secretaria-virtual.vercel.app/register',
    capa: '/img/projetos/donna.jpg',
    capaAlt: 'Tela de cadastro da Donna',
    tecnologias: ['React', 'Autenticacao', 'Vercel'],
    ordem: 1,
    publicado: true,
  },
  {
    slug: 'escopo',
    nome: 'Escopo',
    tagline: 'Propostas comerciais com o documento pronto aparecendo enquanto você preenche.',
    descricao:
      'Formulário de um lado, folha A4 do outro. O que aparece na tela é o que sai na impressão. Propostas ficam salvas no aparelho, com exportação em JSON e 12 testes automatizados cobrindo arredondamento e entrada inválida.',
    problema:
      'Quem presta serviço por conta própria manda orçamento por mensagem ou em planilha improvisada, soma errado e perde trabalho.',
    publico: 'Prestadores de serviço e pequenos estúdios.',
    estagio: 'producao',
    url: 'https://fflucasff.github.io/escopo-propostas/',
    capa: '/img/projetos/escopo.jpg',
    capaAlt: 'Tela do Escopo com proposta em folha A4',
    tecnologias: ['React', 'TypeScript', 'Vite'],
    ordem: 2,
    publicado: true,
  },
  {
    slug: 'opdate',
    nome: 'OpDate',
    tagline: 'Sugere lugares para um encontro e deixa o casal escolher junto.',
    descricao:
      'Filtros por tipo de programa, ocasião, orçamento e distância, com um modo em que as duas pessoas avaliam separadamente até coincidirem.',
    problema: 'A conversa sobre onde ir trava porque ninguém quer decidir sozinho.',
    publico: 'Casais.',
    estagio: 'producao',
    url: 'https://fflucasff.github.io/OPDate/',
    capa: '/img/projetos/opdate.jpg',
    capaAlt: 'Tela do OpDate com sugestões de lugares',
    tecnologias: ['React', 'Filtros dinâmicos'],
    ordem: 3,
    publicado: true,
  },
  {
    slug: 'controle-de-gastos',
    nome: 'Controle de Gastos',
    tagline: 'Controle de gastos com categorias e gráficos, sem criar conta.',
    descricao:
      'Uso imediato, sem cadastro, com categorização na hora, gráficos por categoria e exportação em CSV. Os dados ficam no navegador de quem usa.',
    problema: 'Planilha de finanças exige montagem e manutenção que quase ninguém faz.',
    publico: 'Pessoas que querem acompanhar gastos sem abrir conta em lugar nenhum.',
    estagio: 'producao',
    url: 'https://fflucasff.github.io/Controle-de-Gastos/',
    capa: '/img/projetos/gastos.jpg',
    capaAlt: 'Tela do Controle de Gastos',
    tecnologias: ['React', 'Recharts', 'LocalStorage'],
    ordem: 4,
    publicado: true,
  },
]

export const stackTecnologico = [
  {
    grupo: 'Frontend',
    itens: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
  },
  {
    grupo: 'Backend e dados',
    itens: ['Node.js', 'Prisma', 'MySQL', 'PostgreSQL', 'Python', 'APIs REST'],
  },
  {
    grupo: 'Tracking e marketing',
    itens: ['Google Tag Manager', 'GTM server-side', 'Meta CAPI', 'Google Analytics 4', 'RedTrack'],
  },
  {
    grupo: 'Infraestrutura',
    itens: ['Hostinger', 'Cloudflare', 'Git e GitHub', 'Domínio e SSL', 'Backup e monitoramento'],
  },
]
