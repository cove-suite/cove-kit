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
