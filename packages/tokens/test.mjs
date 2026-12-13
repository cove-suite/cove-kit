// Every colour variable the preset references must exist in tokens.css for both light and dark.
import fs from 'node:fs'
import { createRequire } from 'node:module'
const preset = createRequire(import.meta.url)('./preset.cjs')
const css = fs.readFileSync('tokens.css', 'utf8')
const used = new Set([...JSON.stringify(preset).matchAll(/var\(--([a-z-]+)/g)].map((m) => m[1]))
const defined = new Set([...css.matchAll(/^\s*--([a-z-]+):/gm)].map((m) => m[1]))
const missing = [...used].filter((v) => !defined.has(v))
if (missing.length) { console.error('preset uses undefined variables:', missing); process.exit(1) }
for (const f of ['chat', 'docs', 'sheets', 'slides']) {
  const t = fs.readFileSync(`${f}.css`, 'utf8')
  for (const m of t.matchAll(/--([a-z-]+):/g)) if (!/^(primary|primary-foreground|ring|link)$/.test(m[1])) { console.error(f, 'overrides', m[1]); process.exit(1) }
}
console.log(`ok: ${used.size} variables referenced, all defined`)

// Focus ring must reach 3:1 (WCAG 1.4.11) against the background in each theme and mode.
const lum = ([h, s, l]) => {
  s /= 100; l /= 100
  const k = (n) => { const a = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(a - 3, 9 - a, 1)) }
  const [r, g, b] = [k(0), k(8), k(4)].map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const vars = (text, selector, name) => {
  const block = [...text.matchAll(/(^|\n)([^{}\n]+)\{([^}]*)\}/g)].find((m) => m[2].split(',').map((x) => x.trim()).includes(selector))
  const m = block && block[3].match(new RegExp(`--${name}:\\s*(\\d+(?:\\.\\d+)?) (\\d+(?:\\.\\d+)?)% (\\d+(?:\\.\\d+)?)%`))
  return m && [+m[1], +m[2], +m[3]]
}
for (const f of ['tokens', 'chat', 'docs', 'sheets', 'slides']) {
  const t = fs.readFileSync(`${f}.css`, 'utf8')
  for (const [mode, sel] of [['dark', '.dark'], ['light', '.light']]) {
    const ring = vars(t, sel, 'ring') ?? vars(fs.readFileSync('tokens.css', 'utf8'), sel, 'ring')
    for (const bg of ['background', 'card']) {
      const c = contrast(ring, vars(css, sel, bg))
      if (c < 3) { console.error(`${f} ${mode}: --ring on ${bg} is ${c.toFixed(2)}:1, needs 3:1`); process.exit(1) }
    }
  }
}
console.log('ok: --ring reaches 3:1 on background and card, every theme and mode')
