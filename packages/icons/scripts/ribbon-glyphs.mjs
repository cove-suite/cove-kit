// 24 px ribbon glyphs for Review, Footnotes, Arrange and References, drawn once as centre-lines and used by both styles:
// the standard style keeps them as 2 px strokes, the doodle style outlines them at 1.75 px (hand.mjs) with the usual wobble.
// `d` are stroke paths, `fill` are solid shapes. Grid: 2 px padding, round caps; a dot is a zero-length `h.01` stroke.

const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const circ = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`

// folded-corner page, x 4.5..19.5, y 2.5..21.5
const PAGE = 'M14 2.5H6.5A2 2 0 0 0 4.5 4.5V19.5A2 2 0 0 0 6.5 21.5H17.5A2 2 0 0 0 19.5 19.5V7.5Z'
const FOLD = 'M14 2.5V7.5H19.5'
// the same page left open at the bottom right, for a badge (x 3.5..16.5)
const PAGE_OPEN = 'M16.5 11V7.5L11.5 2.5H5.5A2 2 0 0 0 3.5 4.5V19.5A2 2 0 0 0 5.5 21.5H10'
const FOLD_OPEN = 'M11.5 2.5V7.5H16.5'
const BADGE = circ(17.5, 17.5, 4.5)
const ROWS_OPEN = 'M7 9h5M7 13h3.5'

// a TOC entry: text, then leader dots
const L = (y, x1, x2, ...dots) => `M${x1} ${y}H${x2}` + dots.map((x) => `M${x} ${y}h.01`).join('')

// back square (3.5,3.5,9,9) with the corner under the front square (8.5,8.5) removed
const BACK_L = 'M5 3.5H11A1.5 1.5 0 0 1 12.5 5V8.5H8.5V12.5H5A1.5 1.5 0 0 1 3.5 11V5A1.5 1.5 0 0 1 5 3.5Z'

export const GLYPHS = {
  // ---- Review ----
  'accept-change': { d: [PAGE_OPEN, FOLD_OPEN, ROWS_OPEN, BADGE, 'M15.3 17.7L16.9 19.3L19.8 16.1'] },
  'reject-change': { d: [PAGE_OPEN, FOLD_OPEN, ROWS_OPEN, BADGE, 'M15.8 15.8L19.2 19.2M19.2 15.8L15.8 19.2'] },
  'display-for-review': {
    d: [PAGE_OPEN, FOLD_OPEN, ROWS_OPEN, 'M12.8 17.5C14 15.2 15.7 14 17.3 14S20.6 15.2 21.8 17.5C20.6 19.8 18.9 21 17.3 21S14 19.8 12.8 17.5Z', 'M17.3 17.5h.01'],
  },
  'reviewing-pane': { d: [rr(3, 4, 18, 16, 2), 'M10 4V20', 'M5.5 8.5h2.5M5.5 12h2.5M5.5 15.5h2.5', 'M13 8.5h5M13 12h5M13 15.5h3'] },
  // ---- Footnotes ----
  'insert-footnote': { d: [PAGE, FOLD, 'M7.5 7.5h5M7.5 10.5h3.5', 'M7.5 14.5h3', 'M7.5 17.3l1.4-1V19.3', 'M11.5 17.8h4'] },
  'insert-endnote': { d: [PAGE, FOLD, 'M7.5 7.5h5M7.5 10.5h8.5', 'M7.5 14h9', 'M7.5 17l1.5-1.2V19.2', 'M11.5 17.6h5'] },
  'next-footnote': {
    d: ['M10 2.5H5.5A2 2 0 0 0 3.5 4.5V19.5A2 2 0 0 0 5.5 21.5H12A2 2 0 0 0 14 19.5V6.5Z', 'M10 2.5V6.5H14', 'M6.5 12h1.6', 'M9.8 10.6l1.2-1V12.8', 'M6.5 16h5', 'M19.5 6V18M17.2 15.7L19.5 18L21.8 15.7'],
  },
  'show-notes': { d: [PAGE, FOLD, 'M7.5 7.5h5M7.5 10.5h8.5', rr(7.5, 13.5, 9, 5.5, 1.2), 'M9.8 16.2h4.4'] },
  // ---- Arrange ----
  position: { d: [rr(3.5, 3.5, 17, 17, 2), rr(12, 7, 5, 5, 0.8), 'M6.5 8h3M6.5 11h3', 'M6.5 16h11'] },
  'wrap-text': {
    d: [rr(9.5, 7, 5, 10, 1), 'M3.5 4.5h17M3.5 19.5h17', 'M3.5 8.5h3.5M17 8.5h3.5M3.5 12h3.5M17 12h3.5M3.5 15.5h3.5M17 15.5h3.5'],
  },
  'bring-forward': {
    d: ['M8.5 17.5H5A1.5 1.5 0 0 1 3.5 16V10A1.5 1.5 0 0 1 5 8.5H11A1.5 1.5 0 0 1 12.5 10V12.5', 'M19 10V3.5M16.3 6.2L19 3.5L21.7 6.2'],
    fill: [rr(8.5, 12.5, 9, 9, 1.5)],
  },
  'send-backward': {
    d: [rr(8.5, 8.5, 9, 9, 1.5), 'M5.5 15.5V21M3.2 18.7L5.5 21L7.8 18.7'],
    fill: [BACK_L],
  },
  'align-objects': { d: ['M4 3V21', rr(7, 4, 13, 4, 1), rr(7, 10, 8, 4, 1), rr(7, 16, 10.5, 4, 1)] },
  anchor: { d: [circ(12, 4.6, 2.1), 'M12 6.7V21.5', 'M9 11H15', 'M19 13L21 12A9 9 0 0 1 3 12L5 13'] },
  // ---- References ----
  'table-of-contents': { d: [PAGE, FOLD, L(11, 7.5, 10, 12.2, 14.4, 16.6), L(14.5, 9.5, 11.5, 14, 16.6), L(18, 7.5, 10, 12.2, 14.4, 16.6)] },
  'update-table': {
    d: [PAGE_OPEN, FOLD_OPEN, L(10, 7, 9.5, 11.8, 14), L(13.5, 8.5, 10.5, 12.8), 'M7 17h2.5', 'M21.7 17.5A4.2 4.2 0 1 1 17.5 13.3C18.6 13.3 19.6 13.7 20.4 14.4L21.7 15.7', 'M21.7 12.4V15.7H18.4'],
  },
  'insert-caption': { d: [rr(3.5, 3.5, 17, 11, 2), 'M3.8 12L8.5 8L12 11L14.5 9L20.2 13', 'M16.5 6.8h.01', 'M6.5 18h11M9 21h6'] },
  'cross-reference': {
    d: [rr(3.5, 3.5, 8.5, 10.5, 1.5), 'M6.2 7.2h3M6.2 10.5h2', rr(13, 10, 7.5, 11, 1.5), 'M15.7 13.7h2.2M15.7 17h2.2', 'M7.5 14V17.6A1.4 1.4 0 0 0 8.9 19H12.2', 'M10.4 17.2L12.6 19L10.4 20.8'],
  },
  'insert-bookmark': { d: [rr(4.5, 2.5, 15, 19, 2), 'M13 2.5V11L15.5 9L18 11V2.5', 'M7.5 7.5h3', 'M7.5 14h9M7.5 17.5h5'] },
  'insert-table-of-figures': {
    d: [rr(3.5, 3.5, 7.5, 7, 1.2), 'M5.2 9.3L7.2 6.8L9.3 9.3', rr(3.5, 13.5, 7.5, 7, 1.2), 'M5.2 19.3L7.2 16.8L9.3 19.3', 'M13.5 7h.01M15.6 7h.01M17.7 7h.01M19.8 7h.01', 'M13.5 17h.01M15.6 17h.01M17.7 17h.01M19.8 17h.01'],
  },
}

export const RIBBON_IDS = Object.keys(GLYPHS)
