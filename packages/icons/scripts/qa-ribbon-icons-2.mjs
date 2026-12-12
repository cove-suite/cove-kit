// Renders qa/ribbon-icons-2-{light,dark}.png: the Review / Footnotes / Arrange / References ribbon icons.
// Standard and doodle at 16/20/24 px, large at 32/48/96 px.
//   node scripts/qa-ribbon-icons-2.mjs   (needs playwright-core + Edge; paths below are this machine's)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { RIBBON_IDS } from './ribbon-glyphs.mjs'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const small = [16, 20, 24]
const big = [32, 48, 96]
const read = (rel, size) => fs.readFileSync(path.join(PKG, rel), 'utf8').replace(/ width="\d+" height="\d+"/, '').replace('<svg ', `<svg width="${size}" height="${size}" `)
const panel = (theme) => `<section class="${theme}"><h2>Ribbon icons 2 - ${theme}</h2><table><tr><th></th><th colspan="3">standard</th><th colspan="3">doodle</th><th colspan="3">large</th></tr>${RIBBON_IDS.map(
  (id) =>
    `<tr><td class="n">${id}</td>${small.map((z) => `<td>${read(`svg/standard/${id}.svg`, z)}</td>`).join('')}${small.map((z) => `<td>${read(`svg/${id}.svg`, z)}</td>`).join('')}${big.map((z) => `<td>${read(`svg/large/${id}.svg`, z)}</td>`).join('')}</tr>`,
).join('')}</table></section>`
const html = (theme) => `<!doctype html><meta charset="utf-8"><style>
body{margin:0;font:12px system-ui,sans-serif}
section{padding:16px 20px;display:inline-block}.light{background:#FBF8F2;color:#16263B;--doodle-accent:12 68% 65%}.dark{background:#0D131B;color:#E9EDF1;--doodle-accent:13 67% 70%}
h2{margin:0 0 8px;font-size:13px}th{font-weight:600;text-align:left;padding:4px}td{padding:6px 10px;vertical-align:middle}.n{font-family:monospace;white-space:nowrap}
tr:nth-child(odd) td{border-bottom:1px solid rgba(128,128,128,.18)}
</style>${panel(theme)}`
const browser = await chromium.launch({ executablePath: EDGE })
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ deviceScaleFactor: 2 })
  await page.setContent(html(theme))
  await page.screenshot({ path: path.join(PKG, `qa/ribbon-icons-2-${theme}.png`), fullPage: true })
  await page.close()
  console.log(`wrote qa/ribbon-icons-2-${theme}.png`)
}
await browser.close()
