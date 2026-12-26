// Mesma sequência no servidor e no navegador.
function gerarLinhas() {
  let estado = 7
  return Array.from({ length: 52 }, () =>
    Array.from({ length: 72 }, () => {
      estado = (estado * 9301 + 49297) % 233280
      return estado > 116640 ? '1' : '0'
    }).join(' '),
  ).join('\n')
}

const linhas = gerarLinhas()

export function Binario() {
  return (
    <pre aria-hidden="true" className="lff-bits">{linhas}</pre>
  )
}
