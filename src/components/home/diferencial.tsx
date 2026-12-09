import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { stackTecnologico } from '@/content/site'

const pilares = [
  {
    chave: 'engenharia',
    titulo: 'Engenharia',
    texto:
      'Código próprio, testado e documentado. Nada de tema comprado, construtor visual ou dependência que ninguém sabe manter.',
  },
  {
    chave: 'design',
    titulo: 'Design',
    texto:
      'Direção visual aprovada antes de programar. Design system próprio, com contraste, foco e teclado conferidos.',
  },
  {
    chave: 'dados',
    titulo: 'Dados',
    texto:
      'Medição instalada e conferida na versão publicada. Você sabe de onde veio cada contato, não só quantos chegaram.',
  },
  {
    chave: 'estrategia',
    titulo: 'Estrategia',
    texto:
      'O escopo começa pelo problema comercial. Quando a resposta certa não é o que você pediu, isso é dito na primeira conversa.',
  },
]

/** O que conecta as quatro frentes. Prova concreta no lugar de adjetivo. */
export function Diferencial() {
  return (
    <section className="border-b border-border-subtle" aria-labelledby="diferencial-titulo">
      <div className="shell py-24 md:py-32">
        <SectionHeading
          label="Metodo"
          titulo={<span id="diferencial-titulo">Quatro competências que costumam estar em quatro fornecedores.</span>}
          texto="Na LFF elas acontecem na mesma mesa, com o fundador envolvido do primeiro contato à publicação."
        />

        <div className="mt-16 grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
          {pilares.map((pilar, i) => (
            <Reveal key={pilar.chave} delay={i * 0.06}>
              <div className="h-full bg-surface-base p-8">
                <span className="t-label text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h3 mt-4">{pilar.titulo}</h3>
                <p className="t-body-sm text-ink-muted mt-3">{pilar.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-12 border-t border-border-subtle pt-16 md:grid-cols-2 lg:grid-cols-4">
          {stackTecnologico.map((grupo) => (
            <div key={grupo.grupo}>
              <p className="t-label text-brand-ink mb-5">{grupo.grupo}</p>
              <ul className="flex flex-col gap-2">
                {grupo.itens.map((item) => (
                  <li key={item} className="t-body-sm text-ink-muted font-mono">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
