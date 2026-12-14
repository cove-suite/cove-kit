// Renders qa/light-weight-{light,dark}.png: every glyph used in the Docs menus at 16 and 20 px, weight regular next to light.
// Rendered with the real React components (server render), so it shows exactly what `weight="light"` gives.
//   node scripts/qa-light-weight.mjs   (needs playwright-core + Edge; paths below are this machine's)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as icons from '../src/index.js'
import { RIBBON_IDS } from './ribbon-glyphs.mjs'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const pascal = (n) => 'Icon' + n.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('')
const EXISTING = ['paste', 'link', 'pilcrow', 'lock', 'maximize', 'table', 'trash', 'line-spacing', 'search', 'highlighter', 'format-painter', 'subscript', 'superscript', 'replace', 'select-all', 'page-break', 'word-count', 'change-case', 'dialog-launcher']
const ids = [...EXISTING, ...RIBBON_IDS].filter((id, i, a) => a.indexOf(id) === i && icons[pascal(id)])
const draw = (id, size, weight) => renderToStaticMarkup(createElement(icons[pascal(id)], { size, weight }))
const row = (id) => `<tr><td class="n">${id}</td>${[16, 20].map((z) => `<td>${draw(id, z, 'regular')}</td><td>${draw(id, z, 'light')}</td>`).join('')}</tr>`
const COLS = 3
const per = Math.ceil(ids.length / COLS)
const table = (list) => `<table><tr><th></th><th colspan="2">16 px</th><th colspan="2">20 px</th></tr><tr class="sub"><th></th><th>regular</th><th>light</th><th>regular</th><th>light</th></tr>${list.map(row).join('')}</table>`
const html = (theme) => `<!doctype html><meta charset="utf-8"><style>
body{margin:0;font:12px system-ui,sans-serif}
section{padding:16px 20px;display:inline-flex;gap:28px;align-items:flex-start}.light{background:#FBF8F2;color:#16263B}.dark{background:#0D131B;color:#E9EDF1}
th{font-weight:600;text-align:left;padding:2px 8px}.sub th{font-weight:400;opacity:.6;font-size:11px}td{padding:4px 8px;vertical-align:middle}.n{font-family:monospace;white-space:nowrap;font-size:11px}svg{display:block}
tr:nth-child(odd) td{border-bottom:1px solid rgba(128,128,128,.16)}
</style><section class="${theme}">${Array.from({ length: COLS }, (_, i) => table(ids.slice(i * per, (i + 1) * per))).join('')}</section>`
const browser = await chromium.launch({ executablePath: EDGE })
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ deviceScaleFactor: 2 })
  await page.setContent(html(theme))
  await page.locator('section').screenshot({ path: path.join(PKG, `qa/light-weight-${theme}.png`) })
  await page.close()
  console.log(`wrote qa/light-weight-${theme}.png`)
}
await browser.close()
