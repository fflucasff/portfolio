/* LFF Industries — Design System 2.0
   Gerado a partir de tokens.json. Nao edite a mao: edite o token e gere de novo.
   Requer tokens.css carregado antes, que e quem define os valores por tema. */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        "acid-100": "var(--acid-100)",
        "acid-200": "var(--acid-200)",
        "acid-300": "var(--acid-300)",
        "acid-400": "var(--acid-400)",
        "acid-500": "var(--acid-500)",
        "acid-600": "var(--acid-600)",
        "acid-700": "var(--acid-700)",
        "acid-800": "var(--acid-800)",
        "acid-900": "var(--acid-900)",
        "carbon-900": "var(--carbon-900)",
        "carbon-850": "var(--carbon-850)",
        "carbon-800": "var(--carbon-800)",
        "carbon-750": "var(--carbon-750)",
        "carbon-700": "var(--carbon-700)",
        "carbon-600": "var(--carbon-600)",
        "carbon-500": "var(--carbon-500)",
        "steel-800": "var(--steel-800)",
        "steel-700": "var(--steel-700)",
        "steel-600": "var(--steel-600)",
        "steel-550": "var(--steel-550)",
        "steel-525": "var(--steel-525)",
        "steel-500": "var(--steel-500)",
        "steel-400": "var(--steel-400)",
        "steel-300": "var(--steel-300)",
        "steel-200": "var(--steel-200)",
        "steel-150": "var(--steel-150)",
        "steel-100": "var(--steel-100)",
        "steel-050": "var(--steel-050)",
        "steel-000": "var(--steel-000)",
        "teal-100": "var(--teal-100)",
        "teal-400": "var(--teal-400)",
        "teal-700": "var(--teal-700)",
        "teal-900": "var(--teal-900)",
        "coral-100": "var(--coral-100)",
        "coral-400": "var(--coral-400)",
        "coral-700": "var(--coral-700)",
        "coral-900": "var(--coral-900)",
        "amber-100": "var(--amber-100)",
        "amber-400": "var(--amber-400)",
        "amber-700": "var(--amber-700)",
        "amber-900": "var(--amber-900)",
        "azure-100": "var(--azure-100)",
        "azure-400": "var(--azure-400)",
        "azure-700": "var(--azure-700)",
        "azure-900": "var(--azure-900)",
        "surface-base": "var(--surface-base)",
        "surface": "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "surface-overlay": "var(--surface-overlay)",
        "surface-inverse": "var(--surface-inverse)",
        "surface-sunken": "var(--surface-sunken)",
        "scrim": "var(--scrim)",
        "ink": "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        "ink-faint": "var(--ink-faint)",
        "ink-inverse": "var(--ink-inverse)",
        "ink-on-brand": "var(--ink-on-brand)",
        "ink-on-status": "var(--ink-on-status)",
        "brand": "var(--brand)",
        "brand-hover": "var(--brand-hover)",
        "brand-press": "var(--brand-press)",
        "brand-ink": "var(--brand-ink)",
        "brand-subtle": "var(--brand-subtle)",
        "brand-border": "var(--brand-border)",
        "border-subtle": "var(--border-subtle)",
        "border": "var(--border)",
        "border-strong": "var(--border-strong)",
        "focus-ring": "var(--focus-ring)",
        "success": "var(--success)",
        "success-subtle": "var(--success-subtle)",
        "danger": "var(--danger)",
        "danger-subtle": "var(--danger-subtle)",
        "warning": "var(--warning)",
        "warning-subtle": "var(--warning-subtle)",
        "info": "var(--info)",
        "info-subtle": "var(--info-subtle)",
        "chart-1": "var(--chart-1)",
        "chart-2": "var(--chart-2)",
        "chart-3": "var(--chart-3)",
        "chart-4": "var(--chart-4)",
        "chart-5": "var(--chart-5)",
        "chart-grid": "var(--chart-grid)",
      },
      spacing: {
        "0": "0",
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "16": "64px",
        "20": "80px",
        "24": "96px",
        "32": "128px",
      },
      borderRadius: {
        "none": "0",
        "xs": "2px",
        "sm": "4px",
        "md": "6px",
        "lg": "10px",
        "xl": "16px",
        "2xl": "24px",
        "full": "999px",
      },
      boxShadow: {
        "sm": "var(--shadow-sm)",
        "md": "var(--shadow-md)",
        "lg": "var(--shadow-lg)",
        "glow": "var(--shadow-glow)",
        "inset-line": "var(--shadow-inset-line)",
      },
      zIndex: {
        "base": "0",
        "sticky": "100",
        "drawer": "200",
        "scrim": "300",
        "modal": "400",
        "popover": "500",
        "toast": "600",
      },
      fontFamily: {
        "display": "var(--font-display)",
        "sans": "var(--font-sans)",
        "mono": "var(--font-mono)",
      },
      maxWidth: {
        'prose-lff': '68ch',
        'shell': '1320px',
        'shell-narrow': '960px',
      },
      transitionTimingFunction: {
        'lff': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'rise': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'marquee': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'rise': 'rise 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'marquee': 'marquee 42s linear infinite',
      },
      fontSize: {
              "display-xl": [
                      "72px",
                      {
                              "lineHeight": "68px",
                              "fontWeight": "700",
                              "letterSpacing": "-0.03em"
                      }
              ],
              "display-lg": [
                      "56px",
                      {
                              "lineHeight": "56px",
                              "fontWeight": "700",
                              "letterSpacing": "-0.028em"
                      }
              ],
              "display-md": [
                      "44px",
                      {
                              "lineHeight": "46px",
                              "fontWeight": "700",
                              "letterSpacing": "-0.025em"
                      }
              ],
              "display-sm": [
                      "34px",
                      {
                              "lineHeight": "38px",
                              "fontWeight": "600",
                              "letterSpacing": "-0.02em"
                      }
              ],
              "h1": [
                      "32px",
                      {
                              "lineHeight": "38px",
                              "fontWeight": "600",
                              "letterSpacing": "-0.02em"
                      }
              ],
              "h2": [
                      "26px",
                      {
                              "lineHeight": "32px",
                              "fontWeight": "600",
                              "letterSpacing": "-0.015em"
                      }
              ],
              "h3": [
                      "21px",
                      {
                              "lineHeight": "28px",
                              "fontWeight": "600",
                              "letterSpacing": "-0.01em"
                      }
              ],
              "h4": [
                      "18px",
                      {
                              "lineHeight": "26px",
                              "fontWeight": "600"
                      }
              ],
              "h5": [
                      "16px",
                      {
                              "lineHeight": "22px",
                              "fontWeight": "600"
                      }
              ],
              "h6": [
                      "14px",
                      {
                              "lineHeight": "20px",
                              "fontWeight": "600"
                      }
              ],
              "lead": [
                      "19px",
                      {
                              "lineHeight": "30px",
                              "fontWeight": "400"
                      }
              ],
              "body": [
                      "16px",
                      {
                              "lineHeight": "26px",
                              "fontWeight": "400"
                      }
              ],
              "body-strong": [
                      "16px",
                      {
                              "lineHeight": "26px",
                              "fontWeight": "600"
                      }
              ],
              "body-sm": [
                      "14px",
                      {
                              "lineHeight": "22px",
                              "fontWeight": "400"
                      }
              ],
              "caption": [
                      "13px",
                      {
                              "lineHeight": "18px",
                              "fontWeight": "400"
                      }
              ],
              "micro": [
                      "11px",
                      {
                              "lineHeight": "16px",
                              "fontWeight": "500"
                      }
              ],
              "label": [
                      "11px",
                      {
                              "lineHeight": "14px",
                              "fontWeight": "600",
                              "letterSpacing": "0.16em"
                      }
              ],
              "code": [
                      "14px",
                      {
                              "lineHeight": "22px",
                              "fontWeight": "400"
                      }
              ],
              "data": [
                      "15px",
                      {
                              "lineHeight": "22px",
                              "fontWeight": "500",
                              "letterSpacing": "0.01em"
                      }
              ],
              "data-lg": [
                      "34px",
                      {
                              "lineHeight": "38px",
                              "fontWeight": "500",
                              "letterSpacing": "-0.01em"
                      }
              ]
      },
    },
  },
  plugins: [],
};
