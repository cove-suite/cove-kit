// Renders qa/large-icons-{light,dark}.png (+ @2x): every large icon at 32 px (1x) and 64 px (2x), and mock ribbon rows at 32 px with labels.
//   node scripts/qa-large-icons.mjs   (needs playwright-core + Edge; paths below are this machine's)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { LARGE } from './large.mjs'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const PKG = path.resolve(here, '..')
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_CORE ?? 'D:/Projects/Shaya/landing-wp/node_modules/playwright-core')
const EDGE = process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

const svg = (id, size) => fs.readFileSync(path.join(PKG, 'svg/large', `${id}.svg`), 'utf8').replace(/ width="32" height="32"/, ` width="${size}" height="${size}"`)
const label = (id) => id.split('-').map((w, i) => (i ? w : w[0].toUpperCase() + w.slice(1))).join(' ')

const ribbons = [
  ['Home', [['Clipboard', ['paste']], ['Editing', ['find', 'replace']], ['Paragraph', ['formatting-marks']]]],
  ['Insert', [['Pages', ['blank-page', 'page-break']], ['Tables', ['table']], ['Illustrations', ['picture', 'shapes']], ['Links', ['link']], ['Comments', ['comment']], ['Header & Footer', ['header', 'footer', 'page-number']], ['Text', ['text-box']], ['Symbols', ['equation', 'symbol']]]],
  ['Layout', [['Page Setup', ['margins', 'orientation', 'size', 'columns']]]],
  ['Review', [['Proofing', ['spelling', 'word-count']], ['Comments', ['new-comment']], ['Tracking', ['track-changes']]]],
  ['View', [['Zoom', ['zoom', 'zoom-100', 'page-width']]]],
]
const ribbonRow = ([tab, groups]) =>
  `<div class="rib"><div class="tab">${tab}</div><div class="groups">${groups
    .map(([g, ids]) => `<div class="grp"><div class="btns">${ids.map((id) => `<div class="btn">${svg(id, 32)}<span>${label(id)}</span></div>`).join('')}</div><div class="gl">${g}</div></div>`)
    .join('')}</div></div>`

const panel = (theme) => `<section class="${theme}">
<h2>Large icons - ${theme} (${LARGE.length})</h2>
<div class="grid">${LARGE.map((i) => `<div class="cell"><div class="row">${svg(i.id, 32)}${svg(i.id, 64)}</div><code>${i.id}${i.rtl ? ' (mirrors in RTL)' : ''}</code></div>`).join('')}</div>
<h2>Ribbon rows at 32 px</h2>${ribbons.map(ribbonRow).join('')}</section>`

const css = (theme) => `
body{margin:0;font:12px "Segoe UI",system-ui,sans-serif}
section{padding:20px 24px;width:1180px;box-sizing:border-box}
.light{background:#FBF8F2;color:#16263B;--doodle-accent:12 68% 65%;--card:#fff;--line:#DDD5C6;--ribbon:#F3EEE4}
.dark{background:#0D131B;color:#E9EDF1;--doodle-accent:13 67% 70%;--card:#151E2B;--line:#30425A;--ribbon:#111A25}
h2{margin:14px 0 10px;font-size:13px}
.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}
.cell{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 6px 8px;text-align:center}
.row{display:flex;gap:14px;justify-content:center;align-items:flex-end;margin-bottom:6px}
.cell code{font-size:10px;opacity:.8}
.rib{background:var(--ribbon);border:1px solid var(--line);border-radius:6px;margin-bottom:10px}
.tab{padding:5px 12px;font-weight:600;font-size:12px;border-bottom:1px solid var(--line)}
.groups{display:flex;padding:6px 4px 4px}
.grp{padding:0 8px;border-right:1px solid var(--line)}.grp:last-child{border-right:0}
.btns{display:flex;gap:2px}
.btn{width:72px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 2px 4px;border-radius:4px;text-align:center;line-height:1.15;font-size:11px}
.gl{text-align:center;font-size:10px;opacity:.7;margin-top:4px}`

const browser = await chromium.launch({ executablePath: EDGE })
fs.mkdirSync(path.join(PKG, 'qa'), { recursive: true })
for (const theme of ['light', 'dark']) {
  for (const [dpr, suffix] of [[1, ''], [2, '@2x']]) {
    const page = await browser.newPage({ deviceScaleFactor: dpr, viewport: { width: 1180, height: 800 } })
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css(theme)}</style>${panel(theme)}`)
    const out = path.join(PKG, 'qa', `large-icons-${theme}${suffix}.png`)
    await page.screenshot({ path: out, fullPage: true })
    await page.close()
    console.log('wrote', out)
  }
}
await browser.close()
