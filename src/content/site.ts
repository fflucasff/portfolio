import type { FaqItem, Product, SiteSettings, Stat } from '@/lib/types'

export const siteSettings: SiteSettings = {
  empresaNome: 'LFF Industries',
  slogan: 'Build what comes next.',
  assinatura: 'Engineering. Technology. Innovation.',
  descricao:
    'Engenharia de software, automacao e inteligencia aplicadas aos negocios. A LFF Industries constroi websites, sistemas, plataformas e medicao para empresas que precisam de tecnologia propria.',
  email: 'lff.industries@gmail.com',
  whatsapp: '5535991623621',
  whatsappTexto: 'Ola, vim pelo site da LFF Industries e quero conversar sobre um projeto.',
  cidade: 'Santa Rita do Sapucai',
  estado: 'MG',
  pais: 'BR',
  fundadaEm: '2025',
  github: 'https://github.com/fflucasff',
  linkedin: 'https://linkedin.com/in/lucasff-dev',
  seoTitle: 'LFF Industries | Engenharia de software, automacao e IA',
  seoDescription:
    'Websites, sistemas sob medida, automacao, inteligencia artificial e tracking. A LFF Industries constroi tecnologia propria para empresas em crescimento.',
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
      'Experiencia profissional acumulada do fundador, dentro e fora da LFF Industries, incluindo operacoes privadas sob confidencialidade.',
    ordem: 1,
    visivel: true,
  },
  {
    chave: 'faturamento',
    prefixo: '',
    valor: '6+',
    sufixo: ' digitos',
    titulo: 'Em faturamento rastreado',
    descricao:
      'Volume somado de operacoes de midia medidas e atribuidas pelo fundador, em BRL e USD. Nao e faturamento da LFF Industries.',
    ordem: 2,
    visivel: true,
  },
  {
    chave: 'codigo',
    prefixo: '',
    valor: '100',
    sufixo: '%',
    titulo: 'Codigo proprio',
    descricao: 'Nenhum projeto entregue sobre tema comprado ou construtor visual.',
    ordem: 3,
    visivel: true,
  },
  {
    chave: 'escopo',
    prefixo: '',
    valor: 'Por escrito',
    sufixo: '',
    titulo: 'Antes de comecar',
    descricao: 'Escopo, prazo e investimento definidos e registrados antes da primeira linha de codigo.',
    ordem: 4,
    visivel: true,
  },
]

export const faq: FaqItem[] = [
  {
    pergunta: 'Quanto custa um projeto?',
    resposta:
      'Nao ha tabela. Cada projeto tem escopo, complexidade e requisitos diferentes, e um numero solto antes de entender o problema costuma estar errado nas duas direcoes. Voce recebe uma proposta personalizada, com escopo, prazo e investimento por escrito, antes de comecar.',
  },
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
    pergunta: 'Quanto tempo leva?',
    resposta:
      'Depende do escopo. O prazo e definido por escrito na proposta, antes do inicio, e acompanhado durante a construcao num endereco de teste que fica visivel para voce.',
  },
  {
    pergunta: 'Vou saber de onde vem os meus clientes?',
    resposta:
      'Sim. Todo site sai com a medicao configurada e conferida no ar: voce sabe quantas pessoas entraram e quantas chamaram no WhatsApp.',
  },
  {
    pergunta: 'Ja tenho um site. Vale refazer?',
    resposta:
      'As vezes nao. Se o problema for so um ajuste ou a medicao, a LFF diz isso logo na primeira conversa, em vez de vender um site novo.',
  },
  {
    pergunta: 'A LFF atende agencia?',
    resposta:
      'Sim, em white label, principalmente em tracking e desenvolvimento. Voce entrega para o seu cliente, a LFF constroi e confere nos bastidores.',
  },
  {
    pergunta: 'O codigo fica comigo?',
    resposta:
      'Sim. O codigo e a base de dados do projeto sao de quem contratou, com a documentacao necessaria para outra equipe assumir.',
  },
]

export const metodologia = [
  {
    chave: 'discovery',
    titulo: 'Discovery',
    texto:
      'Voce conta o objetivo comercial e a LFF levanta o que ainda falta decidir. Nesta etapa aparece se o que voce precisa e mesmo o que voce pediu.',
  },
  {
    chave: 'strategy',
    titulo: 'Strategy',
    texto:
      'Escopo, prazo e investimento por escrito. O que fica de fora e listado com a mesma clareza do que entra.',
  },
  {
    chave: 'design',
    titulo: 'Design',
    texto:
      'A direcao visual e aprovada antes de programar, enquanto mudar ainda e barato.',
  },
  {
    chave: 'development',
    titulo: 'Development',
    texto:
      'Construcao com o progresso visivel num endereco de teste, e nao em apresentacao de slide.',
  },
  {
    chave: 'launch',
    titulo: 'Launch & Evolution',
    texto:
      'Publicacao, teste em varias larguras, conferencia da medicao no ar e acompanhamento depois do uso real.',
  },
]

export const fundador = {
  nome: 'Lucas Figueiredo Fernandes',
  cargo: 'Fundador e CEO',
  retrato: '/img/fundador.jpg',
  retratoAlt: 'Retrato de Lucas Figueiredo Fernandes',
  paragrafos: [
    'Lucas Figueiredo Fernandes fundou a LFF Industries em Santa Rita do Sapucai, no Sul de Minas, para entregar tecnologia aplicada a problemas comerciais e operacionais de empresas.',
    'Antes da LFF, trabalhou com tracking e performance em operacoes de midia digital. E dali que vem o cuidado com medicao: um projeto da LFF nao e entregue sem saber de onde vem cada contato.',
    'Quando o projeto pede, a LFF reune colaboradores contratados por projeto, em design, conteudo e desenvolvimento, para ganhar prazo sem perder o padrao de entrega.',
    'Todo projeto tem o fundador envolvido do primeiro contato a publicacao. Na pratica isso significa conversa direta, escopo escrito antes de qualquer linha de codigo e, se o que voce precisa nao for o que voce pediu, isso e dito logo no comeco.',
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
    tagline: 'Secretaria virtual para quem trabalha por conta propria.',
    descricao:
      'Plataforma de organizacao de rotina com cadastro, autenticacao e painel em producao. A arquitetura esta preparada para automacoes.',
    problema: 'Profissionais autonomos organizam agenda e tarefas sem ferramenta propria.',
    publico: 'Profissionais autonomos e pequenos prestadores de servico.',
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
    tagline: 'Propostas comerciais com o documento pronto aparecendo enquanto voce preenche.',
    descricao:
      'Formulario de um lado, folha A4 do outro. O que aparece na tela e o que sai na impressao. Propostas ficam salvas no aparelho, com exportacao em JSON e 12 testes automatizados cobrindo arredondamento e entrada invalida.',
    problema:
      'Quem presta servico por conta propria manda orcamento por mensagem ou em planilha improvisada, soma errado e perde trabalho.',
    publico: 'Prestadores de servico e pequenos estudios.',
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
      'Filtros por tipo de programa, ocasiao, orcamento e distancia, com um modo em que as duas pessoas avaliam separadamente ate coincidirem.',
    problema: 'A conversa sobre onde ir trava porque ninguem quer decidir sozinho.',
    publico: 'Casais.',
    estagio: 'producao',
    url: 'https://fflucasff.github.io/OPDate/',
    capa: '/img/projetos/opdate.jpg',
    capaAlt: 'Tela do OpDate com sugestoes de lugares',
    tecnologias: ['React', 'Filtros dinamicos'],
    ordem: 3,
    publicado: true,
  },
  {
    slug: 'controle-de-gastos',
    nome: 'Controle de Gastos',
    tagline: 'Controle de gastos com categorias e graficos, sem criar conta.',
    descricao:
      'Uso imediato, sem cadastro, com categorizacao na hora, graficos por categoria e exportacao em CSV. Os dados ficam no navegador de quem usa.',
    problema: 'Planilha de financas exige montagem e manutencao que quase ninguem faz.',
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
    itens: ['Hostinger', 'Cloudflare', 'Git e GitHub', 'Dominio e SSL', 'Backup e monitoramento'],
  },
]
