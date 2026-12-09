/**
 * Gera a imagem padrao de compartilhamento (1200x630).
 *
 * A composicao usa o arquivo vetorial da assinatura horizontal, que ja tem o
 * texto em contornos: o resultado nao depende de nenhuma fonte instalada.
 * Rode com `node scripts/build-og.mjs` depois de mudar a marca.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const assinatura = readFileSync('public/brand/lff-horizontal-acid-offwhite.svg', 'utf8')
const corpo = assinatura.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const L = 1200
const A = 630
const larguraMarca = 640
const escala = larguraMarca / 469.52
const alturaMarca = 96 * escala

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}">
  <rect width="${L}" height="${A}" fill="#080808"/>
  <g stroke="#1a1a1a" stroke-width="1">
    ${Array.from({ length: Math.ceil(L / 64) }, (_, i) => `<line x1="${i * 64}" y1="0" x2="${i * 64}" y2="${A}"/>`).join('')}
    ${Array.from({ length: Math.ceil(A / 64) }, (_, i) => `<line x1="0" y1="${i * 64}" x2="${L}" y2="${i * 64}"/>`).join('')}
  </g>
  <path d="M0 0 L300 0 L0 300 Z" fill="#B6FF00" opacity="0.07"/>
  <path d="M${L} ${A} L${L - 300} ${A} L${L} ${A - 300} Z" fill="#B6FF00" opacity="0.07"/>
  <g transform="translate(${(L - larguraMarca) / 2} ${(A - alturaMarca) / 2 - 18}) scale(${escala})">
    ${corpo}
  </g>
  <rect x="${(L - 180) / 2}" y="${A / 2 + 74}" width="180" height="3" fill="#B6FF00"/>
</svg>`

writeFileSync('public/img/og-default.svg', svg)

await sharp(Buffer.from(svg)).png({ quality: 92 }).toFile('public/img/og-default.png')
console.log('public/img/og-default.png gerado')
