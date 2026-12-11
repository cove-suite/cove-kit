// Renders qa/ribbon-icons.png: the new Word ribbon icons and highlighter, both styles, 5 sizes, light and dark.
//   node scripts/qa-ribbon-icons.mjs   (needs playwright-core + Edge; paths below are this machine's)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const ids = ['highlighter', 'paste', 'format-painter', 'subscript', 'superscript', 'grow-font', 'shrink-font', 'line-spacing', 'replace', 'select-all', 'page-break', 'pilcrow', 'word-count', 'change-case', 'dialog-launcher']
const sizes = [16, 20, 24, 32, 96]
const svg = (style, id, size) =>
  fs.readFileSync(path.join(PKG, 'svg', style === 'standard' ? 'standard' : '.', `${id}.svg`), 'utf8').replace('<svg ', `<svg width="${size}" height="${size}" `)
const panel = (theme) => `<section class="${theme}"><h2>${theme}</h2><table><tr><th></th>${['standard', 'doodle'].map((s) => `<th colspan="5">${s}</th>`).join('')}</tr>${ids
  .map((id) => `<tr><td class="n">${id}</td>${['standard', 'doodle'].map((s) => sizes.map((z) => `<td>${svg(s, id, z)}</td>`).join('')).join('')}</tr>`)
  .join('')}</table></section>`
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;display:flex;font:12px system-ui,sans-serif}
section{padding:16px 20px}.light{background:#f6f2ea;color:#1b2a3a}.dark{background:#0e141c;color:#e8edf3}
h2{margin:0 0 8px;font-size:13px}th{font-weight:600;text-align:left;padding:4px}td{padding:6px 8px;vertical-align:middle}.n{font-family:monospace;white-space:nowrap}
</style>${panel('light')}${panel('dark')}`
const browser = await chromium.launch({ executablePath: EDGE })
const page = await browser.newPage({ deviceScaleFactor: 2 })
await page.setContent(html)
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
await page.screenshot({ path: path.join(PKG, 'qa/ribbon-icons.png'), fullPage: true })
await browser.close()
console.log('wrote qa/ribbon-icons.png')
