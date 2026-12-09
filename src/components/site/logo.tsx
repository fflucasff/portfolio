import Link from 'next/link'

/**
 * Marca da LFF Industries.
 *
 * O arquivo é sempre `<img>`: o simbolo nao herda cor e nunca recebe filtro,
 * currentColor ou mix-blend-mode. Em fundo escuro usa-se a versao acid; em
 * fundo claro, a preta.
 */
export function Simbolo({
  size = 32,
  variante = 'acid',
  className,
}: {
  size?: number
  variante?: 'acid' | 'branco' | 'preto'
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/lff-simbolo-${variante}.svg`}
      alt="LFF Industries"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size }}
    />
  )
}

export function Assinatura({
  largura = 168,
  variante = 'acid-offwhite',
  className,
}: {
  largura?: number
  variante?: 'acid-offwhite' | 'branco' | 'preto'
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/lff-horizontal-${variante}.svg`}
      alt="LFF Industries"
      width={largura}
      height={Math.round((largura * 96) / 469.52)}
      className={className}
      style={{ width: largura, height: 'auto' }}
    />
  )
}

export function MarcaLink({ className }: { className?: string }) {
  return (
    <Link href="/" className={className} aria-label="LFF Industries, página inicial">
      <Assinatura largura={158} />
    </Link>
  )
}
