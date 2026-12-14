// The "large" icon set: 32x32 ribbon icons drawn by hand (not scaled from the 24px set).
//
// Style: 1.5 px outline in currentColor, plus ONE soft two-tone layer:
//   fill   currentColor at 0.12 opacity (data-part="fill")
//   accent at most one accent detail in the Tidewater accent (data-part="accent"), as a stroke, a tint (0.24) or a solid
// Layer order when drawn: fill, accent tint, line, accent stroke, accent solid.
// Rules shared by every icon: pages are 18x24 (x 7..25, y 4..28) with 2 px corners and a 5 px folded corner when
// folded; frames use 2-2.5 px corners; text lines are 1.5 px, 3.5 px apart; nothing touches the 1 px outer margin.
// Shapes that overlap are authored so outlines stop where the front shape starts (no hidden-line tricks, no paper colour).
import SvgPath from 'svgpath'

const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)]
/** Clockwise arc (screen coordinates) from angle a0 to a1; `move` starts a new subpath. */
const arc = (cx, cy, r, a0, a1, move = true) => {
  const [x0, y0] = pt(cx, cy, r, a0)
  const [x1, y1] = pt(cx, cy, r, a1)
  return `${move ? `M${x0} ${y0}` : ''}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
}
const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const circ = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`
/** Page outline; c > 0 cuts the top-right corner for a fold. */
const page = (x, y, w, h, r = 2, c = 0) =>
  `M${x + r} ${y}H${x + w - (c || r)}${c ? `L${x + w} ${y + c}` : `A${r} ${r} 0 0 1 ${x + w} ${y + r}`}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const fold = (x, y, w, c) => `M${x + w - c} ${y}V${y + c - 1.5}A1.5 1.5 0 0 0 ${x + w - c + 1.5} ${y + c}H${x + w}`
const lines = (...ls) => ls.map(([x1, x2, y]) => `M${x1} ${y}H${x2}`).join('')
/** Dashes along one straight side, first and last dash flush with the ends. */
const dashSide = (x1, y1, x2, y2, d = 1.6, g = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1)
  const n = Math.max(2, Math.round((L + g) / (d + g)))
  const step = (L - d) / (n - 1)
  const ux = (x2 - x1) / L
  const uy = (y2 - y1) / L
  let out = ''
  for (let i = 0; i < n; i++) {
    const s = i * step
    out += `M${x1 + ux * s} ${y1 + uy * s}L${x1 + ux * (s + d)} ${y1 + uy * (s + d)}`
  }
  return out
}
const turn = (d, deg, tx, ty) => SvgPath(d).rotate(deg, 0, 0).translate(tx, ty).toString()
const move = (d, tx, ty) => SvgPath(d).translate(tx, ty).toString()

// Magnifier parts (lens centre c, radius r, handle at 45 degrees)
const handle = (cx, cy, r, len) => turn(`M${r} -2.25H${r + len - 2.25}A2.25 2.25 0 0 1 ${r + len - 2.25} 2.25H${r}Z`, 45, cx, cy)
const handleBand = (cx, cy, r) => turn(`M${r + 3} -2.25V2.25`, 45, cx, cy)

// ---- link: two chain links (stadium rings) hooked into each other, turned 45 degrees, with a small globe behind (Word's Insert > Link).
// Drawn flat first: ring 1 ends with a round end inside ring 2 and ring 2 ends inside ring 1, so the two round ends cross at the top and the
// bottom. Ring 1 passes over ring 2 at the top and under it at the bottom: a gap is cut in the ring that goes under. The globe's outline stops where the links start.
const LK = { r: 3.1, h: 3.6, d: 3.2, gap: 1.35 } // ring half height, half straight length, distance between the two round-end centres, half gap
const lkDeg = (rad) => (rad * 180) / Math.PI
const lkYc = Math.sqrt(LK.r * LK.r - (LK.d / 2) ** 2)
const lkR1 = -LK.d / 2 // centre of ring 1's right round end
const lkL2 = LK.d / 2 // centre of ring 2's left round end
const lkR1c = lkR1 - LK.h // ring 1 centre x
const lkR2c = lkL2 + LK.h // ring 2 centre x
const lkDelta = lkDeg(LK.gap / LK.r)
const lkBottom1 = lkDeg(Math.atan2(lkYc, -lkR1 + 0)) // crossing seen from ring 1's right end (bottom crossing, 0..90)
const lkTop2 = 360 + lkDeg(Math.atan2(-lkYc, -lkL2)) // crossing seen from ring 2's left end (top crossing, 180..270)
const lkStadium = (cx) => {
  const { r, h } = LK
  return `M${cx - h} ${-r}H${cx + h}A${r} ${r} 0 0 1 ${cx + h} ${r}H${cx - h}A${r} ${r} 0 0 1 ${cx - h} ${-r}Z`
}
// ring 1: gap at the bottom crossing (ring 2 is in front there)
const lkRing1 = (() => {
  const { r, h } = LK
  const cx = lkR1c
  const g0 = lkBottom1 + lkDelta
  const g1 = lkBottom1 - lkDelta + 360
  return arc(cx + h, 0, r, g0, 90) + `H${cx - h}` + arc(cx - h, 0, r, 90, 180, false) + arc(cx - h, 0, r, 180, 270, false) + `H${cx + h}` + arc(cx + h, 0, r, 270, g1, false)
})()
// ring 2: gap at the top crossing (ring 1 is in front there)
const lkRing2 = (() => {
  const { r, h } = LK
  const cx = lkR2c
  const g0 = lkTop2 + lkDelta
  return arc(cx - h, 0, r, g0, 270) + `H${cx + h}` + arc(cx + h, 0, r, 270, 360, false) + arc(cx + h, 0, r, 0, 90, false) + `H${cx - h}` + arc(cx - h, 0, r, 90, lkTop2 - lkDelta, false)
})()
const lkTurn = (d) => turn(d, -45, 18.6, 18.6)
// globe (centre 11.2, 11.2): its outline, meridian and equator stop short of the links at the lower right
const GL = { c: 11.2, r: 8.6 }
const lkE = (t) => [GL.c + 3.8 * Math.sin((t * Math.PI) / 180), GL.c - GL.r * Math.cos((t * Math.PI) / 180)].map((n) => +n.toFixed(2)).join(' ')
const lkGlobe =
  arc(GL.c, GL.c, GL.r, 100, 350) +
  `M${GL.c - GL.r} ${GL.c}H${GL.c + GL.r - 2.4}` +
  `M${GL.c} ${GL.c - GL.r}A3.8 ${GL.r} 0 0 0 ${GL.c} ${GL.c + GL.r}` +
  `M${GL.c} ${GL.c - GL.r}A3.8 ${GL.r} 0 0 1 ${lkE(95)}`

const DOC_LINES = lines([10.5, 21.5, 15], [10.5, 21.5, 18.5], [10.5, 16.5, 22])

const digit1 = (x, y) => `M${x + 0.2} ${y + 1.4}L${x + 1.8} ${y}V${y + 5.6}`
const digit2 = (x, y) => `M${x} ${y + 1.5}C${x + 0.2} ${y + 0.5} ${x + 0.9} ${y} ${x + 1.8} ${y}C${x + 2.8} ${y} ${x + 3.5} ${y + 0.6} ${x + 3.5} ${y + 1.5}C${x + 3.5} ${y + 3} ${x + 0.5} ${y + 3.8} ${x} ${y + 5.6}H${x + 3.6}`
const digit3 = (x, y) => `M${x} ${y + 0.9}Q${x + 0.6} ${y} ${x + 1.8} ${y}Q${x + 3.4} ${y} ${x + 3.4} ${y + 1.4}Q${x + 3.4} ${y + 2.6} ${x + 1.6} ${y + 2.7}Q${x + 3.6} ${y + 2.9} ${x + 3.6} ${y + 4.2}Q${x + 3.6} ${y + 5.6} ${x + 1.8} ${y + 5.6}Q${x + 0.5} ${y + 5.6} ${x} ${y + 4.6}`

// shared parts of the review / arrange icons
const PAGE_OPEN = 'M10.5 26H5A2 2 0 0 1 3 24V5A2 2 0 0 1 5 3H16L21 8V16'
const DOC_LINES_OPEN = lines([7, 17, 9.5], [7, 17, 13], [7, 12, 16.5])
const EYE = 'M17 23.5C19.2 19.7 21.2 18.3 23.5 18.3S27.8 19.7 30 23.5C27.8 27.3 25.8 28.7 23.5 28.7S19.2 27.3 17 23.5Z'
// back square (3,6,13,13) of bring-forward / send-backward: its outline stops at the front square (9,12), and the soft fill skips the covered corner
const BACK_OUT = 'M9 19H5A2 2 0 0 1 3 17V8A2 2 0 0 1 5 6H14A2 2 0 0 1 16 8V12'
const BACK_L = 'M5 6H14A2 2 0 0 1 16 8V12H9V19H5A2 2 0 0 1 3 17V8A2 2 0 0 1 5 6Z'
// a tiny mountain inside a 9 x 7 figure box at (x, y)
const peak = (x, y) => `M${x + 2} ${y + 5.2}L${x + 4.5} ${y + 2.5}L${x + 7} ${y + 5.2}`
// the 24 px anchor shape grown to the 32 px grid
const scaleUp = (d) => SvgPath(d).scale(1.2).translate(1.6, 1.5).toString()

// ---- the icons ------------------------------------------------------------------------------------
// layers: fill (path[]), tint (accent at 0.24), line, stroke (accent outline), solid (accent filled)
const def = (id, rtl, l) => ({ id, rtl, ...l })

export const LARGE_ICONS = [
  def('paste', false, {
    fill: ['M9 6H6.5A2.5 2.5 0 0 0 4 8.5V24.5A2.5 2.5 0 0 0 6.5 27H13V13H22V8.5A2.5 2.5 0 0 0 19.5 6H17Z', page(13, 13, 15, 16, 2, 4)],
    tint: [rr(9, 3.5, 8, 5, 1.5)],
    line: ['M9 6H6.5A2.5 2.5 0 0 0 4 8.5V24.5A2.5 2.5 0 0 0 6.5 27H13', 'M22 13V8.5A2.5 2.5 0 0 0 19.5 6H17', page(13, 13, 15, 16, 2, 4), fold(13, 13, 15, 4), lines([16.5, 24.5, 21], [16.5, 22, 25])],
    stroke: [rr(9, 3.5, 8, 5, 1.5)],
  }),
  def('page-break', false, {
    fill: ['M7 2V11A2 2 0 0 0 9 13H23A2 2 0 0 0 25 11V2Z', 'M7 30V21A2 2 0 0 1 9 19H21L25 23V30Z'],
    line: ['M7 2V11A2 2 0 0 0 9 13H23A2 2 0 0 0 25 11V2', lines([10.5, 21.5, 6], [10.5, 17, 9.5]), 'M7 30V21A2 2 0 0 1 9 19H21L25 23V30', 'M21 19V21.5A1.5 1.5 0 0 0 22.5 23H25', lines([10.5, 17.5, 25], [10.5, 21.5, 28.5])],
    stroke: [[4, 9, 14, 19, 24].map((x) => `M${x + 1} 16h2`).join('') + 'M26 16h2'],
  }),
  def('link', false, {
    fill: [circ(GL.c, GL.c, GL.r)],
    tint: [lkTurn(lkStadium(lkR1c)), lkTurn(lkStadium(lkR2c))],
    line: [lkGlobe, lkTurn(lkRing1), lkTurn(lkRing2)],
  }),
  def('word-count', false, {
    fill: [page(3, 3, 18, 23, 2, 5)],
    tint: [rr(12, 18, 18, 11, 3.5)],
    line: ['M10.5 26H5A2 2 0 0 1 3 24V5A2 2 0 0 1 5 3H16L21 8V16', fold(3, 3, 18, 5), lines([7, 17, 9.5], [7, 17, 13], [7, 12, 16.5])],
    stroke: [rr(12, 18, 18, 11, 3.5), digit1(13.8, 20.7), digit2(19.2, 20.7), digit3(24.6, 20.7)],
  }),
  def('zoom', false, {
    fill: [circ(13, 13, 9.5), handle(13, 13, 9.5, 9.5)],
    line: [circ(13, 13, 9.5), handle(13, 13, 9.5, 9.5), handleBand(13, 13, 9.5)],
    stroke: [arc(13, 13, 6.2, 195, 250)],
  }),
  def('zoom-100', false, {
    fill: [circ(13, 13, 9.5), handle(13, 13, 9.5, 9.5)],
    line: [circ(13, 13, 9.5), handle(13, 13, 9.5, 9.5), handleBand(13, 13, 9.5)],
    stroke: ['M7.7 11.7L9.2 10.2V15.8', 'M12.9 11.9v.01M12.9 14.1v.01', 'M15.3 11.7L16.8 10.2V15.8'],
  }),
  def('page-width', false, {
    fill: [rr(8, 4, 16, 24, 2)],
    line: [rr(8, 4, 16, 24, 2), lines([11.5, 20.5, 8.5], [11.5, 17, 12], [11.5, 20.5, 20], [11.5, 17, 23.5]), 'M3 11V21M29 11V21'],
    stroke: ['M6 16H26M9 13L6 16L9 19M23 13L26 16L23 19'],
  }),
  def('formatting-marks', false, {
    tint: ['M13 5A5.5 5.5 0 0 0 13 16H19V5Z'],
    line: ['M24 5H13A5.5 5.5 0 0 0 13 16H19M19 5V27M24 5V27'],
  }),
  def('table', false, {
    fill: [rr(4, 6, 24, 20, 2.5)],
    tint: ['M4 12V8.5A2.5 2.5 0 0 1 6.5 6H25.5A2.5 2.5 0 0 1 28 8.5V12Z'],
    line: [rr(4, 6, 24, 20, 2.5), 'M4 12H28M4 19H28M12 6V26M20 6V26'],
  }),
  def('picture', false, {
    fill: ['M4 22.5L11.5 14.5L17.5 20.5L20.5 17.5L28 23.5V24.5A2.5 2.5 0 0 1 25.5 27H6.5A2.5 2.5 0 0 1 4 24.5Z'],
    line: [rr(4, 5, 24, 22, 2.5), 'M4 22.5L11.5 14.5L17.5 20.5L20.5 17.5L28 23.5'],
    solid: [circ(22, 10.5, 2.5)],
  }),
  def('comment', true, {
    fill: ['M7 5H25A3 3 0 0 1 28 8V19A3 3 0 0 1 25 22H14L8 27.5V22H7A3 3 0 0 1 4 19V8A3 3 0 0 1 7 5Z'],
    line: ['M7 5H25A3 3 0 0 1 28 8V19A3 3 0 0 1 25 22H14L8 27.5V22H7A3 3 0 0 1 4 19V8A3 3 0 0 1 7 5Z', lines([9, 23, 14], [9, 19, 18])],
    stroke: [lines([9, 17, 10])],
  }),
  def('new-comment', true, {
    fill: ['M6 4H21A3 3 0 0 1 24 7V17A3 3 0 0 1 21 20H12L7 25V20H6A3 3 0 0 1 3 17V7A3 3 0 0 1 6 4Z'],
    tint: [circ(23.5, 23.5, 6)],
    line: ['M16.5 20H12L7 25V20H6A3 3 0 0 1 3 17V7A3 3 0 0 1 6 4H21A3 3 0 0 1 24 7V15.5', lines([7.5, 19.5, 9.5], [7.5, 14.5, 14])],
    stroke: [circ(23.5, 23.5, 6), 'M23.5 20.5V26.5M20.5 23.5H26.5'],
  }),
  def('header', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    tint: ['M7 11V6A2 2 0 0 1 9 4H23A2 2 0 0 1 25 6V11Z'],
    line: [rr(7, 4, 18, 24, 2), 'M7 11H25', lines([10.5, 18, 7.5], [10.5, 21.5, 15.5], [10.5, 21.5, 19], [10.5, 16.5, 22.5])],
  }),
  def('footer', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    tint: ['M7 21V26A2 2 0 0 0 9 28H23A2 2 0 0 0 25 26V21Z'],
    line: [rr(7, 4, 18, 24, 2), 'M7 21H25', lines([10.5, 21.5, 8.5], [10.5, 21.5, 12], [10.5, 16.5, 15.5], [10.5, 18, 24.5])],
  }),
  def('page-number', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    line: [rr(7, 4, 18, 24, 2), lines([10.5, 21.5, 8.5], [10.5, 21.5, 12], [10.5, 16.5, 15.5])],
    stroke: ['M14.2 19.5V26.5M17.8 19.5V26.5M12.5 21.8H19.5M12.5 24.2H19.5'],
  }),
  def('margins', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    line: [rr(7, 4, 18, 24, 2), lines([13, 19, 12], [13, 19, 15.5], [13, 17, 19])],
    stroke: [dashSide(10.5, 7.5, 21.5, 7.5), dashSide(21.5, 7.5, 21.5, 24.5), dashSide(21.5, 24.5, 10.5, 24.5), dashSide(10.5, 24.5, 10.5, 7.5)],
  }),
  def('orientation', false, {
    fill: ['M14 24H6A2 2 0 0 1 4 22V7A2 2 0 0 1 6 5H14A2 2 0 0 1 16 7V17H14Z', rr(14, 17, 15, 11, 2)],
    line: ['M14 24H6A2 2 0 0 1 4 22V7A2 2 0 0 1 6 5H14A2 2 0 0 1 16 7V17', rr(14, 17, 15, 11, 2), lines([7.5, 12.5, 10], [7.5, 12.5, 13.5], [7.5, 10, 17], [18, 25, 21], [18, 22.5, 24.5])],
    stroke: ['M18.5 5A9 9 0 0 1 27.5 14', 'M25.2 11.7L27.5 14.2L29.8 11.7'],
  }),
  def('size', false, {
    fill: [rr(4, 3, 18, 20, 2)],
    line: [rr(4, 3, 18, 20, 2), lines([8, 18, 8], [8, 18, 11.5], [8, 13, 15])],
    stroke: ['M4 27H22M7 24.5L4 27L7 29.5M19 24.5L22 27L19 29.5', 'M27 3V23M24.5 6L27 3L29.5 6M24.5 20L27 23L29.5 20'],
  }),
  def('columns', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    line: [rr(7, 4, 18, 24, 2), lines([10.5, 13.5, 9], [10.5, 13.5, 12.5], [10.5, 13.5, 16], [10.5, 13.5, 19.5], [10.5, 13.5, 23], [18.5, 21.5, 9], [18.5, 21.5, 12.5], [18.5, 21.5, 16], [18.5, 21.5, 19.5], [18.5, 21.5, 23])],
    stroke: ['M16 8V24'],
  }),
  def('blank-page', false, {
    fill: [page(7, 4, 18, 24, 2, 5)],
    tint: ['M20 4L25 9H22A2 2 0 0 1 20 7Z'],
    line: [page(7, 4, 18, 24, 2, 5), fold(7, 4, 18, 5)],
  }),
  def('spelling', false, {
    line: [
      'M3 14L7 3.5L11 14M4.6 10H9.4',
      'M13.5 3.5V14H16.3A2.6 2.6 0 0 0 16.3 8.8H13.5M13.5 3.5H16A2.65 2.65 0 0 1 16 8.8',
      'M27.62 5.37A4.2 5.25 0 1 0 27.62 12.13',
    ],
    stroke: ['M9.5 21L14.5 26L28 15.5'],
  }),
  def('track-changes', false, {
    fill: [page(3, 3, 17, 24, 2, 5)],
    tint: [turn('M0 0L4.5 -2.5H15V2.5H4.5Z', -45, 12.5, 25.5)],
    line: ['M20 13V8L15 3H5A2 2 0 0 0 3 5V25A2 2 0 0 0 5 27H18A2 2 0 0 0 20 25V23', fold(3, 3, 17, 5), lines([7, 16, 9.5], [7, 16, 13], [7, 13, 16.5], [7, 10, 20])],
    stroke: [turn('M0 0L4.5 -2.5H15V2.5H4.5ZM4.5 -2.5V2.5M12 -2.5V2.5', -45, 12.5, 25.5)],
  }),
  def('find', false, {
    fill: [page(3, 3, 16, 23, 2, 4), circ(19, 19, 6.5), handle(19, 19, 6.5, 6.25)],
    line: ['M15 26H5A2 2 0 0 1 3 24V5A2 2 0 0 1 5 3H15L19 7V11', fold(3, 3, 16, 4), lines([7, 16, 9], [7, 12, 12.5], [7, 10, 16], [7, 9, 19.5]), circ(19, 19, 6.5), handle(19, 19, 6.5, 6.25), handleBand(19, 19, 6.5)],
    stroke: [arc(19, 19, 4.3, 195, 250)],
  }),
  def('replace', false, {
    fill: [rr(3, 4, 16, 9, 2), rr(13, 19, 16, 9, 2)],
    line: [rr(3, 4, 16, 9, 2), rr(13, 19, 16, 9, 2), lines([6.5, 14, 8.5], [16.5, 25, 23.5])],
    stroke: ['M21.5 8.5H24A3.5 3.5 0 0 1 27.5 12V16.5M25.3 14.3L27.5 16.5L29.7 14.3'],
  }),
  def('text-box', false, {
    fill: [rr(4, 6, 24, 20, 2)],
    line: [rr(4, 6, 24, 20, 2), lines([9, 23, 12], [9, 23, 16], [9, 17, 20])],
    solid: [[[4, 6], [28, 6], [4, 26], [28, 26]].map(([x, y]) => `M${x - 1.75} ${y - 1.75}h3.5v3.5h-3.5Z`).join('')],
  }),
  def('shapes', false, {
    fill: [rr(3, 3, 10, 10, 1.5), circ(22, 8.5, 5.5), 'M16 16.5L26.5 28.5H5.5Z'],
    line: [rr(3, 3, 10, 10, 1.5), 'M16 16.5L26.5 28.5H5.5Z'],
    stroke: [circ(22, 8.5, 5.5)],
  }),
  def('symbol', false, {
    line: ['M12.5 25.6C9.5 24.8 7 21.5 7 15.5A9 9 0 0 1 25 15.5C25 21.5 22.5 24.8 19.5 25.6'],
    stroke: ['M5.5 26H13M19 26H26.5'],
  }),
  def('equation', false, {
    line: ['M11.5 9.5C11.3 16 10.5 21 8.3 25.5', 'M20.5 9.5C20.3 15 20 20 20.5 22.5C20.8 24.4 22.2 25.5 24 25.5'],
    stroke: ['M5 11.5V9.5H27'],
  }),
  // ---- Review, Footnotes, Arrange, References (ribbon icons 2) ----
  def('accept-change', false, {
    fill: [page(3, 3, 18, 23, 2, 5)],
    tint: [circ(23.5, 23.5, 6)],
    line: [PAGE_OPEN, fold(3, 3, 18, 5), DOC_LINES_OPEN],
    stroke: [circ(23.5, 23.5, 6), 'M20.5 23.7L22.7 25.9L26.8 21.2'],
  }),
  def('reject-change', false, {
    fill: [page(3, 3, 18, 23, 2, 5)],
    tint: [circ(23.5, 23.5, 6)],
    line: [PAGE_OPEN, fold(3, 3, 18, 5), DOC_LINES_OPEN],
    stroke: [circ(23.5, 23.5, 6), 'M21 21L26 26M26 21L21 26'],
  }),
  def('display-for-review', false, {
    fill: [page(3, 3, 18, 23, 2, 5)],
    tint: [EYE],
    line: [PAGE_OPEN, fold(3, 3, 18, 5), DOC_LINES_OPEN],
    stroke: [EYE],
    solid: [circ(23.5, 23.5, 1.9)],
  }),
  def('reviewing-pane', false, {
    fill: [rr(3, 5, 26, 22, 2.5)],
    tint: ['M3 7.5A2.5 2.5 0 0 1 5.5 5H12V27H5.5A2.5 2.5 0 0 1 3 24.5Z'],
    line: [rr(3, 5, 26, 22, 2.5), lines([5.5, 9.5, 10], [5.5, 9.5, 14], [5.5, 9.5, 18], [5.5, 9.5, 22]), lines([15.5, 26.5, 10], [15.5, 26.5, 13.5], [15.5, 22, 17], [15.5, 26.5, 20.5], [15.5, 24, 24])],
    stroke: ['M12 5V27'],
  }),
  def('insert-footnote', false, {
    fill: [page(7, 4, 18, 24, 2, 5)],
    line: [page(7, 4, 18, 24, 2, 5), fold(7, 4, 18, 5), lines([10.5, 21.5, 10.5], [10.5, 21.5, 14]), lines([14.5, 21.5, 23.2])],
    stroke: ['M10.5 18H16', digit1(10.5, 20.4)],
  }),
  def('insert-endnote', false, {
    fill: [page(7, 4, 18, 24, 2, 5)],
    line: [page(7, 4, 18, 24, 2, 5), fold(7, 4, 18, 5), lines([10.5, 21.5, 10.5], [10.5, 16.5, 14]), lines([14.5, 21.5, 23.2])],
    stroke: ['M10.5 18H21.5', digit1(10.5, 20.4)],
  }),
  def('next-footnote', false, {
    fill: [page(5, 4, 16, 24, 2, 5)],
    line: [page(5, 4, 16, 24, 2, 5), fold(5, 4, 16, 5), lines([8.5, 13, 16], [8.5, 17.5, 20], [8.5, 14, 24])],
    stroke: [digit1(15.2, 10.6), 'M26 8V24M22.8 20.8L26 24L29.2 20.8'],
  }),
  def('show-notes', false, {
    fill: [page(7, 4, 18, 24, 2, 5)],
    tint: [rr(10, 17, 12, 8, 1.5)],
    line: [page(7, 4, 18, 24, 2, 5), fold(7, 4, 18, 5), lines([10.5, 21.5, 10.5], [10.5, 17, 14]), lines([13, 19, 21])],
    stroke: [rr(10, 17, 12, 8, 1.5)],
  }),
  def('position', false, {
    fill: [page(7, 4, 18, 24, 2)],
    tint: [rr(15.5, 8, 6.5, 7, 1)],
    line: [page(7, 4, 18, 24, 2), lines([10.5, 13, 9.5], [10.5, 13, 13]), lines([10.5, 21.5, 18.5], [10.5, 21.5, 22], [10.5, 16.5, 25.5])],
    stroke: [rr(15.5, 8, 6.5, 7, 1)],
  }),
  def('wrap-text', false, {
    tint: [rr(12, 9, 8, 10.5, 1.5)],
    line: [lines([4, 28, 5], [4, 9.5, 10.5], [22.5, 28, 10.5], [4, 9.5, 14], [22.5, 28, 14], [4, 9.5, 17.5], [22.5, 28, 17.5], [4, 28, 23], [4, 22, 26.5])],
    stroke: [rr(12, 9, 8, 10.5, 1.5)],
  }),
  def('bring-forward', false, {
    fill: [BACK_L],
    tint: [rr(9, 12, 13, 13, 2)],
    line: [BACK_OUT, 'M27.5 13V4M24.3 7.2L27.5 4L30.7 7.2'],
    stroke: [rr(9, 12, 13, 13, 2)],
  }),
  def('send-backward', false, {
    fill: [rr(9, 12, 13, 13, 2)],
    tint: [BACK_L],
    line: [rr(9, 12, 13, 13, 2), 'M27.5 19V28M24.3 24.8L27.5 28L30.7 24.8'],
    stroke: [BACK_OUT],
  }),
  def('align-objects', false, {
    fill: [rr(9, 5, 18, 6, 1.5), rr(9, 13, 11, 6, 1.5), rr(9, 21, 14, 6, 1.5)],
    line: [rr(9, 5, 18, 6, 1.5), rr(9, 13, 11, 6, 1.5), rr(9, 21, 14, 6, 1.5)],
    stroke: ['M5 3V29'],
  }),
  def('anchor', false, {
    tint: [scaleUp(circ(12, 4, 2))],
    line: [scaleUp('M12 6V22M9 11H15'), scaleUp('M19 13L21 12A9 9 0 0 1 3 12L5 13')],
    stroke: [scaleUp(circ(12, 4, 2))],
  }),
  def('table-of-contents', false, {
    fill: [page(7, 4, 18, 24, 2, 5)],
    line: [page(7, 4, 18, 24, 2, 5), fold(7, 4, 18, 5), lines([10.5, 14, 10.5], [13, 16, 15], [10.5, 14, 19.5], [13, 15.5, 24]), lines([20.5, 21.5, 10.5], [20.5, 21.5, 15], [20.5, 21.5, 19.5], [20.5, 21.5, 24])],
    stroke: ['M16.2 10.5h.01M18.4 10.5h.01M18.4 15h.01M16.2 19.5h.01M18.4 19.5h.01M17.6 24h.01M19.2 24h.01'],
  }),
  def('update-table', false, {
    fill: [page(3, 3, 18, 23, 2, 5)],
    tint: [circ(23.5, 23.5, 6)],
    line: [PAGE_OPEN, fold(3, 3, 18, 5), lines([7, 10.5, 10.5], [9, 12.5, 14], [7, 10.5, 17.5], [9, 12, 21]), 'M13 10.5h.01M15.2 10.5h.01M15 14h.01M13 17.5h.01M15.2 17.5h.01'],
    stroke: [circ(23.5, 23.5, 6), 'M27.3 23.5A3.8 3.8 0 1 1 23.5 19.7', 'M22.2 18.2L24.2 19.7L22.2 21.3'],
  }),
  def('insert-caption', false, {
    fill: [rr(4, 4, 24, 16, 2.5)],
    line: [rr(4, 4, 24, 16, 2.5), 'M4 17.5L11.5 11L16.5 16L19.5 13L28 20'],
    solid: [circ(22, 9.5, 2)],
    stroke: [lines([8, 24, 24.5], [11, 21, 28])],
  }),
  def('cross-reference', false, {
    fill: [rr(3, 3, 13, 16.5, 2), rr(18, 13, 11, 16, 2)],
    line: [rr(3, 3, 13, 16.5, 2), lines([6.5, 12.5, 8], [6.5, 12.5, 11.5], [6.5, 10, 15]), rr(18, 13, 11, 16, 2), lines([21, 26, 18], [21, 26, 21.5], [21, 24, 25])],
    stroke: ['M9.5 19.5V23.5A2 2 0 0 0 11.5 25.5H15', 'M13 23.3L15.2 25.5L13 27.7'],
  }),
  def('insert-bookmark', false, {
    fill: [rr(7, 4, 18, 24, 2)],
    tint: ['M15.5 4V15.5L19 12.5L22.5 15.5V4Z'],
    line: [rr(7, 4, 18, 24, 2), lines([10.5, 12.5, 9], [10.5, 12.5, 12.5]), lines([10.5, 21.5, 20], [10.5, 17, 23.5])],
    stroke: ['M15.5 4V15.5L19 12.5L22.5 15.5V4'],
  }),
  def('insert-table-of-figures', false, {
    fill: [rr(3.5, 3, 9, 7, 1.5), rr(3.5, 12.5, 9, 7, 1.5), rr(3.5, 22, 9, 7, 1.5)],
    line: [rr(3.5, 3, 9, 7, 1.5), peak(3.5, 3), rr(3.5, 12.5, 9, 7, 1.5), peak(3.5, 12.5), rr(3.5, 22, 9, 7, 1.5), peak(3.5, 22), lines([26.5, 28, 6.5], [26.5, 28, 16], [26.5, 28, 25.5])],
    stroke: [[6.5, 16, 25.5].map((y) => [14.5, 17.5, 20.5, 23.5].map((x) => `M${x} ${y}h.01`).join('')).join('')],
  }),
  def('delete-table', false, {
    fill: [rr(3, 3, 15, 15, 2)],
    tint: [circ(23.5, 23.5, 6)],
    line: [rr(3, 3, 15, 15, 2), 'M3 8h15M3 13h15M8 3v15M13 3v15'],
    stroke: [circ(23.5, 23.5, 6), 'M21 21l5 5M26 21l-5 5'],
  }),
  def('autofit', false, {
    fill: [rr(3, 4, 26, 17, 2.5)],
    line: [rr(3, 4, 26, 17, 2.5), 'M3 10h26M12 4v17M20.5 4v17'],
    stroke: ['M3.5 26h25', 'M6.5 23.3L3.5 26l3 2.7', 'M25.5 23.3l3 2.7-3 2.7'],
  }),
]
const norm = (ds = []) => ds.map((d) => SvgPath(d).abs().round(2).toString()).join('')

/** Normalised layers: { id, rtl, fill, tint, line, stroke, solid } with one path-data string per layer ('' = none). */
export const LARGE = LARGE_ICONS.map((i) => ({
  id: i.id,
  rtl: i.rtl,
  fill: norm(i.fill),
  tint: norm(i.tint),
  line: norm(i.line),
  stroke: norm(i.stroke),
  solid: norm(i.solid),
}))

export const LARGE_STROKE = 1.5
export const LARGE_FILL_OPACITY = 0.12
export const LARGE_TINT_OPACITY = 0.24
export const LARGE_ACCENT_HEX = '#E28168'
/** CSS value of the accent: an app override, else the Tidewater token, else the hex. */
export const LARGE_ACCENT_CSS = 'var(--cove-accent,hsl(var(--doodle-accent,12 68% 65%)))'

/** Control-point bounds of a layer set (a conservative box: arcs are converted to curves). */
export function boundsOf(icon) {
  let minX = 99, minY = 99, maxX = -99, maxY = -99
  for (const k of ['fill', 'tint', 'line', 'stroke', 'solid']) {
    if (!icon[k]) continue
    SvgPath(icon[k]).abs().unarc().iterate((seg, _i, x, y) => {
      const pts = []
      for (let j = 1; j < seg.length; j += 2) pts.push([seg[j], seg[j + 1]])
      if (seg[0] === 'H') pts.push([seg[1], y])
      if (seg[0] === 'V') pts.push([x, seg[1]])
      for (const [px, py] of pts) {
        if (px === undefined || py === undefined || Number.isNaN(px) || Number.isNaN(py)) continue
        minX = Math.min(minX, px); maxX = Math.max(maxX, px); minY = Math.min(minY, py); maxY = Math.max(maxY, py)
      }
    })
  }
  return { minX, minY, maxX, maxY }
}
