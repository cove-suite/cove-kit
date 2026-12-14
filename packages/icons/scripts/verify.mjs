// Runtime checks of the generated React package (server render) and of the mapping tables.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as icons from '../src/index.js'
import { COVE_ICON_IDS, COVE_LARGE_ICON_IDS, COVE_LARGE_DIRECTIONAL_IDS } from '../src/ids.js'

const html = (el) => renderToStaticMarkup(el)

const plain = html(createElement(icons.IconBell, { size: 18, className: 'x', strokeWidth: 3 }))
assert.match(plain, /width="18"/)
assert.match(plain, /aria-hidden="true"/)
assert.match(plain, /class="x"/)
// default style is standard (Lucide strokes); strokeWidth is honoured
assert.equal(icons.getCoveIconStyle(), 'standard')
assert.match(plain, /stroke="currentColor"/)
assert.match(plain, /stroke-width="3"/)
assert.match(html(createElement(icons.IconBell)), /stroke-width="2"/)
assert.match(html(createElement(icons.IconBell, { size: 12, strokeWidth: 1, absoluteStrokeWidth: true })), /stroke-width="2"/)
icons.setCoveIconStyle('doodle')
assert.doesNotMatch(html(createElement(icons.IconBell, { strokeWidth: 3 })), /stroke-width/)
assert.match(html(createElement(icons.IconBell)), /fill="currentColor"/)
icons.setCoveIconStyle('standard')

const labelled = html(createElement(icons.IconBell, { 'aria-label': 'Alerts' }))
assert.doesNotMatch(labelled, /aria-hidden/)
assert.match(labelled, /role="img"/)

const titled = html(createElement(icons.IconBell, { title: 'Alerts' }))
assert.match(titled, /<title>Alerts<\/title>/)

const dir = html(createElement(icons.IconSend))
assert.match(dir, /scaleX\(var\(--cove-dir, ?1\)\)/)
assert.doesNotMatch(plain, /cove-dir/)

assert.equal(Object.keys(icons).filter((k) => k.startsWith("Icon") && !k.startsWith('IconLarge')).length, COVE_ICON_IDS.length, 'index exports one component per icon id')

const mapping = JSON.parse(fs.readFileSync(new URL('../mapping.json', import.meta.url)))
for (const [k, v] of [...Object.entries(mapping.lucide), ...Object.entries(mapping.material)])
  assert.ok(mapping.icons[v], `${k} -> unknown ${v}`)
console.log(`ok: ${COVE_ICON_IDS.length} components render; mapping resolves (${Object.keys(mapping.lucide).length} lucide, ${Object.keys(mapping.material).length} material)`)

// ---- large (32 px) set ----
const pascal = (n) => n.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('')
assert.ok(COVE_LARGE_ICON_IDS.length >= 28, 'large set has the planned icons')
assert.equal(new Set(COVE_LARGE_ICON_IDS).size, COVE_LARGE_ICON_IDS.length, 'large ids are unique')
assert.equal(Object.keys(icons).filter((k) => k.startsWith('IconLarge')).length, COVE_LARGE_ICON_IDS.length, 'one IconLarge* component per large id')
assert.deepEqual(COVE_LARGE_DIRECTIONAL_IDS, ['comment', 'new-comment'])
for (const id of COVE_LARGE_ICON_IDS) {
  const C = icons['IconLarge' + pascal(id)]
  assert.ok(C, 'component for ' + id)
  const out = html(createElement(C))
  assert.match(out, /viewBox="0 0 32 32"/)
  assert.match(out, /width="32"/)
  assert.match(out, /data-part="line"/)
  assert.match(out, /stroke-width="1.5"/)
  assert.doesNotMatch(out, /gradient|filter|<image/i)
  const raw = fs.readFileSync(new URL('../svg/large/' + id + '.svg', import.meta.url), 'utf8')
  assert.doesNotMatch(raw, /gradient|filter|<image/i)
  for (const m of raw.matchAll(/data-part="([^"]+)"/g)) assert.ok(['fill', 'line', 'accent'].includes(m[1]), id + ': part ' + m[1])
  assert.ok((raw.match(/data-accent="stroke"/g) ?? []).length <= 1 && (raw.match(/data-part="accent"/g) ?? []).length <= 3, id + ': accent layers')
  assert.equal(/scaleX/.test(out), COVE_LARGE_DIRECTIONAL_IDS.includes(id), id + ': mirrors only where listed')
}
const lp = html(createElement(icons.IconLargePaste, { size: 48, accent: 'red', color: 'blue', title: 'Paste' }))
assert.match(lp, /width="48"/)
assert.match(lp, /--cove-accent:red/)
assert.match(lp, /color:blue/)
assert.match(lp, /data-part="fill"[^>]*fill-opacity="0.12"/)
assert.match(lp, /var\(--cove-accent,hsl\(var\(--doodle-accent,12 68% 65%\)\)\)/)
assert.match(lp, /#E28168/)
assert.match(lp, /<title>Paste<\/title>/)
console.log(`ok: ${COVE_LARGE_ICON_IDS.length} large icons render (parts, accent override, RTL list)`)

// ---- weight ----
assert.match(html(createElement(icons.IconBell, { weight: 'light' })), /stroke-width="1.5"/)
assert.match(html(createElement(icons.IconBell, { weight: 'regular' })), /stroke-width="2"/)
assert.match(html(createElement(icons.IconBell, { weight: 'light', strokeWidth: 1 })), /stroke-width="1"/)
assert.match(html(createElement(icons.IconDeleteCells, { weight: 'light' })), /fill-opacity="0.45"/)
assert.doesNotMatch(html(createElement(icons.IconDeleteCells)), /fill-opacity/)
assert.match(html(createElement(icons.IconLargePaste, { weight: 'light' })), /stroke-width="1.1"/)
icons.setCoveIconStyle('doodle')
assert.equal(html(createElement(icons.IconBell, { weight: 'light' })), html(createElement(icons.IconBell)), 'doodle ignores weight')
icons.setCoveIconStyle('standard')
console.log('ok: weight light/regular (standard, large; doodle unchanged)')
