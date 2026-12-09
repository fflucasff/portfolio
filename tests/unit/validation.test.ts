import { describe, expect, it } from 'vitest'
import {
  briefingSchema,
  caminhoDeMidia,
  contatoSchema,
  erroDeCampo,
  loginSchema,
  projetoSchema,
  settingsSchema,
  statSchema,
  urlPublica,
} from '@/lib/validation'

const briefingValido = {
  servico: 'website' as const,
  descricao: 'Preciso de um site institucional com formulario e medicao configurada.',
  nome: 'Maria Souza',
  whatsapp: '(35) 99999-9999',
  email: 'maria@exemplo.com',
  preferencia: 'whatsapp' as const,
  privacidade: true as const,
}

describe('briefingSchema', () => {
  it('aceita um briefing minimo valido', () => {
    const r = briefingSchema.safeParse(briefingValido)
    expect(r.success).toBe(true)
  })

  it('recusa descricao curta demais', () => {
    const r = briefingSchema.safeParse({ ...briefingValido, descricao: 'curto' })
    expect(r.success).toBe(false)
  })

  it('recusa WhatsApp sem DDD', () => {
    const r = briefingSchema.safeParse({ ...briefingValido, whatsapp: '99999' })
    expect(r.success).toBe(false)
  })

  it('exige o aceite da politica de privacidade', () => {
    const r = briefingSchema.safeParse({ ...briefingValido, privacidade: false })
    expect(r.success).toBe(false)
    if (!r.success) {
      expect(erroDeCampo(r.error).privacidade).toBe('É preciso concordar com a política de privacidade.')
    }
  })

  it('recusa servico fora da lista', () => {
    const r = briefingSchema.safeParse({ ...briefingValido, servico: 'qualquer-coisa' })
    expect(r.success).toBe(false)
    if (!r.success) {
      expect(erroDeCampo(r.error).servico).toBe('Escolha uma solução.')
    }
  })

  it('preserva os parametros de atribuicao', () => {
    const r = briefingSchema.parse({
      ...briefingValido,
      utmSource: 'google',
      utmCampaign: 'institucional',
    })
    expect(r.utmSource).toBe('google')
    expect(r.utmCampaign).toBe('institucional')
  })
})

describe('contatoSchema', () => {
  it('aceita um contato valido', () => {
    const r = contatoSchema.safeParse({
      nome: 'Joao',
      email: 'joao@exemplo.com',
      whatsapp: '35 99999 9999',
      descricao: 'Quero conversar sobre um sistema.',
      privacidade: true,
    })
    expect(r.success).toBe(true)
  })

  it('recusa e-mail invalido', () => {
    const r = contatoSchema.safeParse({
      nome: 'Joao',
      email: 'joao',
      whatsapp: '35 99999 9999',
      descricao: 'Quero conversar sobre um sistema.',
      privacidade: true,
    })
    expect(r.success).toBe(false)
  })
})

describe('urlPublica', () => {
  it('aceita http e https', () => {
    expect(urlPublica.safeParse('https://lffindustries.com').success).toBe(true)
    expect(urlPublica.safeParse('http://exemplo.com').success).toBe(true)
  })

  it('aceita vazio', () => {
    expect(urlPublica.safeParse('').success).toBe(true)
  })

  it('recusa javascript: e data:', () => {
    expect(urlPublica.safeParse('javascript:alert(1)').success).toBe(false)
    expect(urlPublica.safeParse('data:text/html,<script>').success).toBe(false)
  })
})

describe('caminhoDeMidia', () => {
  it('aceita caminho interno', () => {
    expect(caminhoDeMidia.safeParse('/img/projetos/lais.jpg').success).toBe(true)
  })

  it('recusa caminho protocolo-relativo', () => {
    expect(caminhoDeMidia.safeParse('//evil.example/x.png').success).toBe(false)
  })

  it('recusa javascript:', () => {
    expect(caminhoDeMidia.safeParse('javascript:alert(1)').success).toBe(false)
  })
})

const projetoValido = {
  slug: 'meu-projeto',
  nome: 'Meu Projeto',
  segmento: 'Saude',
  categoria: 'Site institucional',
  natureza: 'comercial',
  status: 'rascunho',
  ano: '2026',
  resumo: 'Um site institucional para uma clinica.',
  capa: '/img/projetos/exemplo.jpg',
  capaAlt: 'Pagina inicial do site',
  layout: 'browser-window',
}

describe('projetoSchema', () => {
  it('aceita um projeto valido', () => {
    expect(projetoSchema.safeParse(projetoValido).success).toBe(true)
  })

  it('recusa slug com maiuscula ou espaco', () => {
    expect(projetoSchema.safeParse({ ...projetoValido, slug: 'Meu Projeto' }).success).toBe(false)
  })

  it('exige capa', () => {
    expect(projetoSchema.safeParse({ ...projetoValido, capa: '' }).success).toBe(false)
  })

  it('transforma listas de texto em array, ignorando linhas vazias', () => {
    const r = projetoSchema.parse({
      ...projetoValido,
      tecnologias: 'React\n\nTypeScript\n  \nVite',
    })
    expect(r.tecnologias).toEqual(['React', 'TypeScript', 'Vite'])
  })

  it('recusa cor fora de hexadecimal', () => {
    expect(projetoSchema.safeParse({ ...projetoValido, corDestaque: 'vermelho' }).success).toBe(false)
    expect(projetoSchema.safeParse({ ...projetoValido, corDestaque: '#1c1a17' }).success).toBe(true)
  })

  it('recusa ano fora do formato', () => {
    expect(projetoSchema.safeParse({ ...projetoValido, ano: '26' }).success).toBe(false)
  })
})

describe('statSchema', () => {
  it('exige a fonte do numero', () => {
    const base = { chave: 'projetos', valor: '100', titulo: 'Projetos', ordem: 1 }
    expect(statSchema.safeParse({ ...base, descricao: 'curto' }).success).toBe(false)
    expect(
      statSchema.safeParse({
        ...base,
        descricao: 'Experiencia acumulada do fundador, dentro e fora da LFF Industries.',
      }).success,
    ).toBe(true)
  })
})

describe('settingsSchema', () => {
  const base = {
    empresaNome: 'LFF Industries',
    slogan: 'Build what comes next.',
    assinatura: 'Engineering. Technology. Innovation.',
    descricao: 'Engenharia de software, automacao e inteligencia aplicadas aos negocios.',
    email: 'lff.industries@gmail.com',
    whatsapp: '5535991623621',
    whatsappTexto: 'Ola, vim pelo site da LFF Industries.',
    cidade: 'Santa Rita do Sapucai',
    estado: 'MG',
    pais: 'BR',
    fundadaEm: '2025',
    seoTitle: 'LFF Industries | Engenharia de software',
    seoDescription:
      'Websites, sistemas sob medida, automacao, inteligencia artificial e tracking para empresas em crescimento.',
  }

  it('aceita a configuracao padrao', () => {
    expect(settingsSchema.safeParse(base).success).toBe(true)
  })

  it('recusa WhatsApp com formatacao', () => {
    expect(settingsSchema.safeParse({ ...base, whatsapp: '(35) 99162-3621' }).success).toBe(false)
  })
})

describe('loginSchema', () => {
  it('recusa senha curta', () => {
    expect(loginSchema.safeParse({ email: 'a@b.com', senha: '123' }).success).toBe(false)
  })
})

describe('antiabuso', () => {
  it('o campo armadilha nao e rejeitado pelo schema', () => {
    // Quem decide e a rota, que responde 200 sem gravar. Recusar aqui avisaria
    // ao robo que a armadilha foi detectada.
    const r = briefingSchema.safeParse({ ...briefingValido, website: 'http://spam.example' })
    expect(r.success).toBe(true)
    expect(r.success && r.data.website).toBe('http://spam.example')
  })

  it('a mensagem de privacidade e escrita em portugues', () => {
    const r = briefingSchema.safeParse({ ...briefingValido, privacidade: false })
    expect(r.success).toBe(false)
    if (!r.success) {
      const issue = r.error.issues.find((i) => i.path.includes('privacidade'))
      expect(issue?.message).toContain('política de privacidade')
    }
  })
})
