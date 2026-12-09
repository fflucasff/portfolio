'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { track, type Evento } from '@/lib/tracking'
import { EVENTOS } from '@/lib/tracking'

const validos = new Set<string>(EVENTOS)

/**
 * Medicao do site.
 *
 * Carrega GTM ou GA4 somente quando o identificador existe no ambiente, e
 * escuta cliques marcados com `data-track`, para que nenhuma pagina precise
 * repetir a chamada de evento.
 */
export function Analytics({ gaId, gtmId }: { gaId?: string; gtmId?: string }) {
  useEffect(() => {
    function aoClicar(evento: MouseEvent) {
      const alvo = (evento.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
      if (!alvo) return
      const nome = alvo.dataset.track
      if (!nome || !validos.has(nome)) return

      const parametros: Record<string, string> = {}
      for (const [chave, valor] of Object.entries(alvo.dataset)) {
        if (chave === 'track' || !valor) continue
        if (chave.startsWith('track')) {
          const limpo = chave.slice(5).toLowerCase()
          if (limpo) parametros[limpo] = valor
        }
      }
      track(nome as Evento, parametros)
    }

    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])

  if (gtmId) {
    return (
      <>
        <Script id="lff-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
      </>
    )
  }

  if (gaId) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="lff-ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
        </Script>
      </>
    )
  }

  return null
}
