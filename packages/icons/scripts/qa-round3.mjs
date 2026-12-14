// Renders qa/round3-{light,dark}.png: the pin, paste badge, format painter, replace, paragraph direction and eyedropper glyphs and the large link,
// each at 16/20/24 in regular and light weight (large ones at 32 and 48), the previous versions beside them, and the light-weight comparison row.
//   node scripts/qa-round3.mjs   (needs playwright-core + Edge; paths below are this machine's)
// The "current" versions are read from git (OLD_REF, default origin/main as it was before this change: set OLD_REF to the commit before it once merged).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const OLD_REF = process.env.OLD_REF ?? 'origin/main'

const old = (rel) => {
  try {
    return execFileSync('git', ['show', `${OLD_REF}:packages/icons/${rel}`], { cwd: PKG, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return null
  }
}
const now = (rel) => fs.readFileSync(path.join(PKG, rel), 'utf8')
const sized = (svg, size) => svg.replace(/^<svg[^>]*>/, (t) => t.replace(/ (width|height)="\d+"/g, '').replace('<svg ', `<svg width="${size}" height="${size}" `))
// what weight="light" does in the React component: stroke 1.5 and solid fills at 45%
const light = (svg) => svg.replace('stroke-width="2"', 'stroke-width="1.5"').replace(/fill="currentColor"/g, 'fill="currentColor" fill-opacity="0.45"')
const std = (src, id, size, weight) => {
  const svg = src === 'old' ? old(`svg/standard/${id}.svg`) : now(`svg/standard/${id}.svg`)
  if (!svg) return '<span class="none">-</span>'
  return sized(weight === 'light' ? light(svg) : svg, size)
}
const doodle = (id, size) => sized(now(`svg/${id}.svg`), size)
const SIZES = [16, 20, 24]

const ICONS = ['pin', 'pin-off', 'paste-text-only', 'paste-keep-source', 'paste-merge', 'format-painter', 'replace', 'ltr', 'rtl', 'eyedropper']
const NEW_ONLY = new Set(['ltr', 'rtl', 'eyedropper'])
const cells = (src, id) => ['regular', 'light'].map((w) => SIZES.map((z) => `<td>${std(src, id, z, w)}</td>`).join('')).join('')
const smallRow = (id) =>
  `<tr><td class="n">${id}</td>${NEW_ONLY.has(id) ? '<td colspan="6" class="none">new</td>' : cells('old', id)}<td class="sep"></td>${cells('new', id)}<td class="sep"></td><td>${doodle(id, 24)}</td><td>${doodle(id, 48)}</td></tr>`
const smallTable = `<table><tr><th></th><th colspan="6">current (main)</th><th></th><th colspan="6">new</th><th></th><th colspan="2">doodle</th></tr>
<tr class="sub"><th></th><th colspan="3">regular 16 / 20 / 24</th><th colspan="3">light 16 / 20 / 24</th><th></th><th colspan="3">regular 16 / 20 / 24</th><th colspan="3">light 16 / 20 / 24</th><th></th><th>24</th><th>48</th></tr>${ICONS.map(smallRow).join('')}</table>`

const large = (rel, size) => sized(rel, size)
const largeTable = `<table><tr><th></th><th colspan="2">current (main)</th><th class="sep"></th><th colspan="2">new</th></tr><tr class="sub"><th></th><th>32</th><th>48</th><th></th><th>32</th><th>48</th></tr>
<tr><td class="n">link (large)</td><td>${large(old('svg/large/link.svg'), 32)}</td><td>${large(old('svg/large/link.svg'), 48)}</td><td class="sep"></td><td>${large(now('svg/large/link.svg'), 32)}</td><td>${large(now('svg/large/link.svg'), 48)}</td></tr></table>`

const ROW = ['format-painter', 'replace', 'bold', 'italic', 'scissors', 'copy']
const weightTable = `<table><tr><th>light weight</th>${ROW.map((id) => `<th>${id === 'scissors' ? 'cut' : id}</th>`).join('')}</tr>${SIZES.map((z) => `<tr><td class="n">${z} px</td>${ROW.map((id) => `<td>${std('new', id, z, 'light')}</td>`).join('')}</tr>`).join('')}
<tr class="sub"><th>for comparison: before</th><th>format-painter</th><th>replace</th><th colspan="4"></th></tr>${SIZES.map((z) => `<tr><td class="n">${z} px</td>${['format-painter', 'replace'].map((id) => `<td>${std('old', id, z, 'light')}</td>`).join('')}<td colspan="4"></td></tr>`).join('')}</table>`

const html = (theme) => `<!doctype html><meta charset="utf-8"><style>
body{margin:0;font:12px "Segoe UI",system-ui,sans-serif}
section{padding:16px 20px;display:inline-block}
.light{background:#FBF8F2;color:#16263B;--doodle-accent:12 68% 65%}.dark{background:#0D131B;color:#E9EDF1;--doodle-accent:13 67% 70%}
h2{margin:14px 0 6px;font-size:13px}h2:first-child{margin-top:0}
table{border-collapse:collapse;margin-bottom:6px}th{font-weight:600;text-align:left;padding:3px 8px}.sub th{font-weight:400;opacity:.6;font-size:11px}
td{padding:5px 8px;vertical-align:middle}.n{font-family:monospace;white-space:nowrap;font-size:11px}.none{opacity:.45}
.sep{width:18px;padding:0}svg{display:block}
tr:nth-child(odd) td{border-bottom:1px solid rgba(128,128,128,.16)}
</style><section class="${theme}"><h2>Small icons, standard style (${theme})</h2>${smallTable}<h2>Large icon</h2>${largeTable}<h2>Weights next to each other</h2>${weightTable}</section>`

const browser = await chromium.launch({ executablePath: EDGE })
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
for (const theme of ['light', 'dark']) {
  const page = await browser.newPage({ deviceScaleFactor: 2 })
  await page.setContent(html(theme))
  await page.locator('section').screenshot({ path: path.join(PKG, `qa/round3-${theme}.png`) })
  await page.close()
  console.log(`wrote qa/round3-${theme}.png`)
}
await browser.close()
