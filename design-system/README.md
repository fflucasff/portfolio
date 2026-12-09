# LFF Industries — Design System 2.0

Identidade oficial **Black & Acid Green**. Este pacote é a fonte única de verdade visual da LFF Industries: tokens, componentes, logo em vetor e o brand book completo.

Versão 2.0 · Dezembro de 2026 · Símbolo definitivo aprovado

---

## O que tem aqui

```
LFF-Design-System-2.0/
├── README.md                  este arquivo — integração
├── CLAUDE.md                  regras para o Claude Code ler primeiro
├── brand/                     brand book e documentação (10 documentos)
├── tokens/
│   ├── tokens.json            os 82 tokens de cor + escalas, com nota de uso em cada um
│   ├── tokens.css             as variáveis CSS, por tema  ← carregue primeiro
│   ├── tokens.ts              valores resolvidos por tema, tipados, para uso em JS
│   ├── tailwind.config.js     tema para Tailwind v3
│   └── tailwind-theme.css     bloco @theme para Tailwind v4
├── components/
│   ├── bundle.css             estilos dos 28 componentes  ← carregue depois de tokens.css
│   ├── lff.esm.js             os 28 componentes como módulo ES (React / Next.js)
│   ├── bundle.js              os mesmos, como script clássico (window.LFF)
│   ├── index.d.ts             tipos e documentação de props
│   └── <Componente>/          README de uso + preview.html por componente
├── assets/
│   ├── logo/                  12 SVGs: símbolo, wordmark, horizontal, vertical
│   ├── favicon/               favicon.svg, PNGs, apple-touch-icon, webmanifest
│   └── social/                gabarito dos 12 templates de rede social
└── examples/                  Next.js App Router, React/Vite e HTML puro
```

---

## Integração em Next.js (App Router)

**1. Copie os arquivos**

```bash
cp tokens/tokens.css          app/
cp components/bundle.css      app/
cp components/lff.esm.js      lib/lff/
cp components/index.d.ts      lib/lff/lff.esm.d.ts
cp -r assets/favicon/*        public/
cp -r assets/logo             public/
```

**2. `app/globals.css`** — a ordem importa

```css
@import "./tokens.css";   /* 1º: as variáveis */
@import "./bundle.css";   /* 2º: os componentes */

/* amarra as fontes do next/font aos tokens de família */
:root {
  --font-display: var(--font-space-grotesk), "Segoe UI", system-ui, sans-serif;
  --font-sans:    var(--font-manrope), "Segoe UI", system-ui, sans-serif;
  --font-mono:    var(--font-ibm-plex-mono), ui-monospace, SFMono-Regular, monospace;
}

body { background: var(--surface-base); color: var(--ink); font-family: var(--font-sans); }
```

**3. `app/layout.tsx`**

```tsx
import { Space_Grotesk, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-space-grotesk" });
const sans    = Manrope({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-manrope" });
const mono    = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-ibm-plex-mono" });

export const metadata = {
  title: "LFF Industries",
  description: "Engenharia de software, sistemas sob medida, IA e infraestrutura digital.",
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
};
export const viewport = { themeColor: "#080808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="dark" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

**4. Use os componentes**

```tsx
import { Button, SectionHeading, ServiceBlock } from "@/lib/lff/lff.esm.js";

export default function Page() {
  return (
    <main style={{ padding: "var(--space-20)" }}>
      <SectionHeading number="01" eyebrow="Engenharia" title="Build what comes next." display>
        Sistemas que sustentam operação real, do modelo de dados ao deploy.
      </SectionHeading>
      <Button variant="primary" iconAfter="arrow">Solicitar proposta</Button>
    </main>
  );
}
```

`lff.esm.js` começa com `"use client"` porque alguns componentes têm estado (`Tabs`, `Modal`). Importe de um Client Component, ou aceite que a página que os usa vire client.

---

## Integração em React (Vite, CRA)

```jsx
import "./tokens.css";
import "./bundle.css";
import { Button } from "./lib/lff.esm.js";
```

Carregue as fontes pelo Google Fonts no `index.html`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap">
```

## HTML puro

```html
<html data-theme="dark">
  <link rel="stylesheet" href="tokens.css">
  <link rel="stylesheet" href="bundle.css">
  <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
  <script src="bundle.js"></script>  <!-- expõe window.LFF -->
```

---

## Tailwind

**v4** — no seu CSS, depois de `@import "tailwindcss"`:

```css
@import "tailwindcss";
@import "./tokens.css";
@import "./tailwind-theme.css";
```

**v3** — no `tailwind.config.js`, use o arquivo pronto ou faça merge do `theme.extend`.

Nos dois casos as classes saem com o nome do token: `bg-surface`, `text-ink-muted`, `border-border-strong`, `text-brand-ink`, `p-6` (= `space-6`), `rounded-md`, `shadow-glow`, `font-display`, `text-display-lg`.

Como as cores apontam para variáveis CSS, trocar `data-theme` troca o tema inteiro sem recompilar.

---

## Temas

```html
<html data-theme="dark">   <!-- padrão da marca -->
<html data-theme="light">  <!-- documento impresso, contrato, proposta assinada -->
```

**O tema Light não é um espelho do Dark.** O Acid Green tem luminância 0,815 — comporta-se como cor clara. Sobre branco dá 1,1:1 e some. Por isso `brand-ink` e `focus-ring` escurecem no Light e `ink-on-status` inverte. Use os tokens semânticos e isso acontece sozinho; escreva `#B6FF00` na mão e o seu Light quebra.

---

## As quatro regras que não se negociam

1. **Texto sobre o verde é `ink-on-brand`** (obsidian). Branco sobre o Acid Green dá 1,2:1.
2. **Em fundo claro o símbolo é preto.** Use `lff-simbolo-preto.svg`, nunca o verde.
3. **As cores de status não são a marca.** `success` é teal, `danger` vermelho, `warning` âmbar, `info` azul. O Acid Green nunca significa "deu certo".
4. **Um lugar verde por tela.** Um CTA, um número, um `shadow-glow`. Dois já é demais.

Tudo o mais está em `brand/`. Leia `brand/00-brand-book.md` primeiro, `brand/02-identidade-visual.md` antes de aplicar a logo e `brand/08-acessibilidade.md` antes de fechar qualquer tela.

---

## Fontes e licenças

Space Grotesk, Manrope e IBM Plex Mono são **SIL Open Font License 1.1** — livres para uso comercial, inclusive embarcadas. O wordmark em `assets/logo/` já está vetorizado em contornos, então não depende da fonte instalada.

O símbolo, o wordmark e as travas são propriedade da LFF Industries.
