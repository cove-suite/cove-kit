// Renders qa/ribbon-icons-3-{light,dark}.png: the glyphs for menu options (table commands, header and footer, page numbers, breaks, spacing, review menus).
// Standard and doodle at 16/20/24 px, then one 48 px column: the real large icon where the large set has one, else the doodle scaled to 48.
//   node scripts/qa-ribbon-icons-3.mjs   (needs playwright-core + Edge; paths below are this machine's)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { OPTION_IDS, OPTION_LARGE_IDS } from './ribbon-glyphs.mjs'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const small = [16, 20, 24]
const big = [32, 48, 96]
const doodleSizes = [16, 20, 24]
const REFS = ['table', 'trash', 'line-spacing', 'search']
const read = (rel, size) => fs.readFileSync(path.join(PKG, rel), 'utf8').replace(/^<svg[^>]*>/, (t) => t.replace(/ (width|height)="\d+"/g, '').replace('<svg ', `<svg width="${size}" height="${size}" `))
const row = (id, ref) =>
  `<tr${ref ? ' class="ref"' : ''}><td class="n">${id}${ref ? ' (existing)' : ''}</td>${small.map((z) => `<td>${read(`svg/standard/${id}.svg`, z)}</td>`).join('')}${doodleSizes.map((z) => `<td>${read(`svg/${id}.svg`, z)}</td>`).join('')}<td>${
    !ref && OPTION_LARGE_IDS.includes(id) ? read(`svg/large/${id}.svg`, 48) : read(`svg/${id}.svg`, 48)
  }</td></tr>`
const panel = (theme) => `<section class="${theme}"><h2>Menu option icons - ${theme}</h2><table><tr><th></th><th colspan="3">standard 16 / 20 / 24 px</th><th colspan="3">doodle 16 / 20 / 24 px</th><th>large 48 px (drawn large set where it has one: delete-table, autofit; otherwise the doodle at 48)</th></tr>${REFS.map((id) => row(id, true)).join('')}${OPTION_IDS.map((id) => row(id, false)).join('')}</table></section>`
const html = (theme) => `<!doctype html><meta charset="utf-8"><style>
body{margin:0;font:12px system-ui,sans-serif}
section{padding:16px 20px;display:inline-block}.light{background:#FBF8F2;color:#16263B;--doodle-accent:12 68% 65%}.dark{background:#0D131B;color:#E9EDF1;--doodle-accent:13 67% 70%}
h2{margin:0 0 8px;font-size:13px}th{font-weight:600;text-align:left;padding:4px}td{padding:6px 10px;vertical-align:middle}.n{font-family:monospace;white-space:nowrap}
tr.ref{opacity:.75}
tr:nth-child(odd) td{border-bottom:1px solid rgba(128,128,128,.18)}
</style>${panel(theme)}`
const browser = await chromium.launch({ executablePath: EDGE })
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ deviceScaleFactor: 2 })
  await page.setContent(html(theme))
  await page.locator('section').screenshot({ path: path.join(PKG, `qa/ribbon-icons-3-${theme}.png`) })
  await page.close()
  console.log(`wrote qa/ribbon-icons-3-${theme}.png`)
}
await browser.close()
