import SvgPath from 'svgpath'

// 24 px ribbon glyphs for Review, Footnotes, Arrange and References, drawn once as centre-lines and used by both styles:
// the standard style keeps them as 2 px strokes, the doodle style outlines them at 1.75 px (hand.mjs) with the usual wobble.
// `d` are stroke paths, `fill` are solid shapes. Grid: 2 px padding, round caps; a dot is a zero-length `h.01` stroke.

// turn by `deg` about the centre, optionally scaled up by `k` and moved by (dx, dy)
const rot = (d, deg, k = 1, dx = 0, dy = 0) => SvgPath(d).abs().translate(-12, -12).scale(k).rotate(deg, 0, 0).translate(12 + dx, 12 + dy).round(2).toString()
const mirrorX = (d) => SvgPath(d).abs().matrix([-1, 0, 0, 1, 24, 0]).round(2).toString()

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


// ---- table, page and review command glyphs (menu options) ----
// a table frame x..x+w, y..y+h with its cell lines
const tbl = (x, y, w, h, r = 2) => rr(x, y, w, h, r)
// small 2x2 table (12 px, big cells so it stays open at 16 px) used by the delete icons, with a 4 px badge at the bottom right
const T3 = rr(3, 3, 12, 12, 1.5)
const T3_LINES = 'M3 9h12M9 3v12'
// a plain x the same weight as the plus on the insert icons (no circle)
const XBADGE = ['M16 16l5.5 5.5M21.5 16L16 21.5']
// a '#' number mark about 5.6 x 4.5 px
const HASH = (x, y) => `M${x + 1.8} ${y}l-.8 4.5M${x + 4.4} ${y}l-.8 4.5M${x} ${y + 1.4}h5.6M${x - 0.4} ${y + 3.1}h5.6`
// dashed horizontal break line
const DASH = (y) => `M3.5 ${y}h2.2M8.4 ${y}h2.2M13.3 ${y}h2.2M18 ${y}h2.5`
// a page body of text lines
const TEXT = (x1, x2, ...ys) => ys.map((y) => `M${x1} ${y}H${x2}`).join('')

// the clipboard of the paste badges: open at the lower right so the badge (12.5..22 x 12..21.5) has room
const PASTE_CLIP = 'M9.5 20.5H5.5a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V9.5'
const PASTE_ROWS = ['M7 4.5V3h4v1.5', 'M6.5 9.5h5M6.5 13.2h4']

// a pushpin drawn upright (round head, tapered body, flange, needle), then turned 45 degrees: head up and right, needle down and left
const PIN_UP = ['M10 3.5H14V9.5L16.5 13.5H7.5L10 9.5Z', 'M12 13.5V21']
// a paintbrush drawn upright (handle, ferrule, bristles), turned 45 degrees
const BRUSH_UP = [rr(10.5, 2.5, 3, 8, 0.8), rr(7.5, 10.5, 9, 9, 1), 'M7.5 13.5h9']
// a pilcrow with a direction arrow underneath (left to right; rtl is its mirror image)
const LTR = ['M17 3H11a3.5 3.5 0 0 0 0 7h2M13 3V14M17 3V14', 'M4 18.5h16M16.8 15.5l3.2 3-3.2 3']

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

  // ---- table commands ----
  'insert-row-above': { d: [tbl(3.5, 10.5, 17, 10), 'M3.5 15.5h17M12 10.5v10', 'M12 3v5M9.5 5.5h5'] },
  'insert-row-below': { d: [tbl(3.5, 3.5, 17, 10), 'M3.5 8.5h17M12 3.5v10', 'M12 16v5M9.5 18.5h5'] },
  'insert-column-left': { d: [tbl(10.5, 3.5, 10, 17), 'M10.5 12h10M15.5 3.5v17', 'M3 12h5M5.5 9.5v5'] },
  'insert-column-right': { d: [tbl(3.5, 3.5, 10, 17), 'M3.5 12h10M8.5 3.5v17', 'M16 12h5M18.5 9.5v5'] },
  'delete-cells': { d: [T3, T3_LINES, ...XBADGE], fill: [rr(3, 3, 6, 6, 0)] },
  'delete-columns': { d: [T3, T3_LINES, ...XBADGE], fill: [rr(3, 3, 6, 12, 0)] },
  'delete-rows': { d: [T3, T3_LINES, ...XBADGE], fill: [rr(3, 3, 12, 6, 0)] },
  'delete-table': { d: [T3, T3_LINES, ...XBADGE] },
  'merge-cells': { d: [tbl(3.5, 4.5, 17, 15), 'M3.5 12h17M12 12v7.5', 'M8 8.2h8M9.8 6.5L8 8.2l1.8 1.7M14.2 6.5L16 8.2l-1.8 1.7'] },
  'split-cells': { d: [tbl(3.5, 4.5, 17, 15), 'M3.5 12h17M12 4.5V12', 'M8 15.8h8M9.8 14.1L8 15.8l1.8 1.7M14.2 14.1L16 15.8l-1.8 1.7'] },
  'split-table': { d: [tbl(3.5, 3.5, 17, 6.5), 'M12 3.5V10', tbl(3.5, 14, 17, 6.5), 'M12 14v6.5', 'M7 12h.01M12 12h.01M17 12h.01'] },
  autofit: { d: [tbl(3.5, 3.5, 17, 12), 'M10 3.5v12M15.5 3.5v12', 'M3.5 19.5h17M6 17.3L3.5 19.5L6 21.7M18 17.3L20.5 19.5L18 21.7'] },
  'autofit-contents': { d: [tbl(8.5, 5, 7, 14), 'M10.3 9h3.4M10.3 12h3.4M10.3 15h3.4', 'M2.5 12h4M5 10.3l1.7 1.7L5 13.7', 'M21.5 12h-4M19 10.3l-1.7 1.7 1.7 1.7'] },
  'autofit-window': { d: ['M2.5 3.5V20.5M21.5 3.5V20.5', tbl(5.5, 5.5, 13, 13, 1.5), 'M12 5.5v13M5.5 12h13'] },
  'fixed-column-width': { d: ['M4.5 3.5v17M19.5 3.5v17', 'M4.5 12h15', 'M8 9L4.5 12L8 15M16 9L19.5 12L16 15'] },
  'distribute-rows': { d: [tbl(3.5, 3.5, 12, 17), 'M3.5 9.2h12M3.5 14.8h12', 'M19.5 4v16M17.5 6L19.5 4L21.5 6M17.5 18L19.5 20L21.5 18'] },
  'distribute-columns': { d: [tbl(3.5, 3.5, 17, 12), 'M9.2 3.5v12M14.8 3.5v12', 'M4 19.5h16M6 17.5L4 19.5L6 21.5M18 17.5L20 19.5L18 21.5'] },
  'table-properties': { d: [tbl(3.5, 3.5, 17, 17), 'M3.5 9h17M9 9v11.5', 'M13 13h5M13 16.5h3'] },
  'convert-text-to-table': { d: ['M3.5 6h5.5M3.5 10h4M3.5 14h5.5M3.5 18h4', 'M10.5 12h3M12.2 10.3L13.9 12L12.2 13.7', tbl(15, 4.5, 6, 15, 1.5), 'M15 9.5h6M15 14.5h6'] },
  borders: { d: [tbl(3.5, 3.5, 17, 17), 'M12 5.5v1.5M12 9.5v1.5M12 13.5v1.5M12 17.5v1.5M5.5 12h1.5M9.5 12h1.5M13.5 12h1.5M17.5 12h1.5'] },
  // ---- header, footer and page numbers ----
  'edit-header': { d: [PAGE, FOLD, 'M7.5 12h9M7.5 15.5h4', 'M13 20l.8-3L19.5 11.3a1.4 1.4 0 0 1 2 2L15.8 19.2Z'], fill: [rr(7.5, 5.5, 5, 2.5, 0.6)] },
  'remove-header': { d: [PAGE, FOLD, 'M7.5 12h5', 'M15 15l4.5 4.5M19.5 15L15 19.5'], fill: [rr(7.5, 5.5, 5, 2.5, 0.6)] },
  'edit-footer': { d: [PAGE, FOLD, 'M7.5 8.5h9M7.5 12h4', 'M13 20l.8-3L19.5 11.3a1.4 1.4 0 0 1 2 2L15.8 19.2Z'], fill: [rr(7.5, 16.5, 5, 2.5, 0.6)] },
  'remove-footer': { d: [PAGE, FOLD, 'M7.5 8.5h5', 'M15 15l4.5 4.5M19.5 15L15 19.5'], fill: [rr(7.5, 16.5, 5, 2.5, 0.6)] },
  'page-number-top': { d: [PAGE, FOLD, 'M6.5 11.5h11', 'M6.5 14.5h11M6.5 17.5h7'], fill: [rr(6.5, 4.8, 5.5, 4, 0.8)] },
  'page-number-bottom': { d: [PAGE, FOLD, 'M6.5 6.5h7M6.5 9.5h11', 'M6.5 14h11'], fill: [rr(9.2, 16, 5.5, 3.6, 0.8)] },
  'page-number-current': { d: [PAGE, FOLD, 'M6.5 7h7M6.5 10h11', 'M6.5 14.5h2', 'M17 12v5.5M15.6 12h2.8M15.6 17.5h2.8'], fill: [rr(10, 12.6, 5, 3.8, 0.8)] },
  'page-number-format': { d: [PAGE, FOLD, 'M10.2 8.5L9.4 16M14.2 8.5L13.4 16M7.6 11.2h8M7.2 13.6h8'] },
  'remove-page-numbers': { d: [PAGE, FOLD, 'M7.5 8.5h6M7.5 12h4', 'M14.5 14.5l5 5M19.5 14.5l-5 5'], fill: [rr(7.5, 16.5, 4, 2.5, 0.6)] },
  'column-break': { d: [rr(3.5, 3.5, 17, 17, 2), 'M5.8 7h3.4M5.8 10.5h3.4M5.8 14h3.4', 'M14.8 7h3.4M14.8 10.5h3.4', 'M12 4v2.2M12 9v2.2M12 14v2.2M12 19v.5'] },
  'section-break-next': { d: ['M5 3.5h14M5 7h9', DASH(11.5), 'M5 15.5h14M5 19h9', 'M18 14.5v5M16.2 17.7L18 19.5l1.8-1.8'] },
  'section-break-continuous': { d: ['M5 4.5h14M5 8h14', DASH(12), 'M5 16h14M5 19.5h9'] },
  'section-break-even': { d: ['M5 3.5h14M5 7h9', DASH(11.5), 'M5 15.5h9', 'M16 15.5v4.5M19 15.5v4.5'] },
  'section-break-odd': { d: ['M5 3.5h14M5 7h9', DASH(11.5), 'M5 15.5h9', 'M17.5 15.5v4.5'] },
  'document-info': { d: [PAGE, FOLD, 'M7.5 8h5M7.5 12h9'] },
  // ---- paragraph spacing, find ----
  'space-before': { d: ['M3.5 4h17', 'M3.5 14h17M3.5 18.5h11', 'M8 6.5v5.5M6.2 8.3L8 6.5l1.8 1.8M6.2 10.2L8 12l1.8-1.8'] },
  'space-after': { d: ['M3.5 5.5h17M3.5 10h11', 'M3.5 20h17', 'M8 12.5v5.5M6.2 14.3L8 12.5l1.8 1.8M6.2 16.2L8 18l1.8-1.8'] },
  'advanced-find': { d: [circ(10, 10, 6.5), 'M15 15l5.5 5.5', 'M7 8.5h6M7 11.5h4'] },
  'go-to': { d: ['M3.5 12h12M10.5 7l5 5-5 5', 'M20 4v16'] },
  // ---- track changes menus ----
  'accept-next': { d: ['M3.5 12.5l4.2 4.2L15 8', 'M16.5 8.5l4 3.8-4 3.8'] },
  'reject-next': { d: ['M3.5 8l7 7M10.5 8l-7 7', 'M13.5 11.5h7M17.8 8.3L21 11.5l-3.2 3.2'] },
  'reject-all': { d: ['M3.5 7.5l6 6M9.5 7.5l-6 6', 'M12.5 10.5l6 6M18.5 10.5l-6 6'] },
  'markup-insertions': { d: [PAGE, FOLD, 'M7.5 12h9', 'M10 17.5h5M12.5 15v5'] },
  'markup-formatting': { d: ['M3.5 19.5L8.5 5l5 14.5M5.4 14.5h6.2', 'M16 9h4.5M16 13h4.5M16 17h4.5'] },
  'review-all-markup': { d: [PAGE, FOLD, 'M7.5 9h9M7.5 12.5h9M7.5 16h5', 'M2.5 9v7'] },
  'review-simple': { d: [PAGE, FOLD, 'M7.5 9h9M7.5 12.5h9M7.5 16h5', 'M2.5 9.5v4'] },
  'review-none': { d: [PAGE, FOLD, 'M7.5 9h9M7.5 12.5h9M7.5 16h5'] },
  'review-original': { d: [PAGE_OPEN, FOLD_OPEN, ROWS_OPEN, 'M21.7 17.5A4.2 4.2 0 1 0 17.5 21.7', 'M13.3 17.5V14.2H16.6'] },
  // ---- right-click menu, paste options, ribbon display options ----
  font: { d: ['M3.5 19.5L8.5 5l5 14.5M5.4 14.5h6.2', circ(17.5, 16.5, 2.8), 'M20.3 13.7v5.8'] },
  'paste-keep-source': { d: [PASTE_CLIP, ...PASTE_ROWS, 'M21.6 12.4L18.2 15.8'], fill: [circ(15.9, 18.5, 2.5)] },
  'paste-merge': { d: [PASTE_CLIP, ...PASTE_ROWS, 'M12.8 13.4h2.8l3 3.3M12.8 20.1h2.8l3-3.3M18.6 16.75H22M20.3 15.1l1.7 1.65-1.7 1.65'] },
  // the three paste badges share one badge box (x 12.5..22, y 12..21.5) and one clipboard that is open at the lower right
  'paste-text-only': { d: [PASTE_CLIP, ...PASTE_ROWS, 'M12.8 21.5L17.25 12L21.7 21.5M14.6 18.2h5.3'] },
  'remove-link': { d: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', 'M3.5 3.5l17 17'] },
  'edit-field': { d: [rr(3.5, 4.5, 13, 10, 2), 'M7 8.5h6M7 11.5h3', 'M12 20l.8-3L18.5 11.3a1.4 1.4 0 0 1 2 2L14.8 19.2Z'] },
  'field-codes': { d: ['M9 4.5c-2 0-3 1-3 3v2c0 1.5-.8 2.5-2.5 2.5 1.7 0 2.5 1 2.5 2.5v2c0 2 1 3 3 3', 'M15 4.5c2 0 3 1 3 3v2c0 1.5.8 2.5 2.5 2.5-1.7 0-2.5 1-2.5 2.5v2c0 2-1 3-3 3'] },
  'ignore-all': { d: ['M3.5 17.5L7.5 6l4 11.5M5 13.5h5', circ(17, 15.5, 4.5), 'M13.8 18.7l6.4-6.4'] },
  'add-to-dictionary': { d: [rr(3.5, 3.5, 12, 17, 2), 'M7.5 3.5v17', 'M18.5 9.5v6M15.5 12.5h6'] },
  'close-header-footer': { d: [PAGE, FOLD, 'M10 12l4 4M14 12l-4 4'], fill: [rr(7.5, 5.5, 5, 2, 0.5), rr(7.5, 18, 9, 1.8, 0.5)] },
  'ribbon-auto-hide': { d: [rr(3, 4, 18, 16, 2), 'M3 8.5h18', 'M9 16l3-3 3 3'] },
  'ribbon-tabs-only': { d: [rr(3, 4, 18, 16, 2), 'M3 8.5h18', 'M6.5 6.3h2M10.5 6.3h2M14.5 6.3h2'] },
  'ribbon-show-all': { d: [rr(3, 4, 18, 16, 2), 'M3 8.5h18', 'M6.5 6.3h2M10.5 6.3h2M14.5 6.3h2', 'M3 14h18', 'M6 11.3h2.5M11 11.3h2.5M16 11.3h2'] },
  'quick-access-toolbar': { d: [rr(3, 5, 18, 7, 2), 'M6.5 8.5h.01M10 8.5h.01M13.5 8.5h.01', 'M16.5 7.8l1.5 1.7 1.5-1.7', 'M3 16h18M3 19.5h11'] },
}

const PIN = { k: 1.2, dx: -0.6, dy: 0.6 }
const BRUSH = { k: 1.15, dx: 0, dy: 0 }
const DROP = { k: 1.2, dx: -0.35, dy: 0.35 }
GLYPHS['pin'] = { d: PIN_UP.map((d) => rot(d, 45, PIN.k, PIN.dx, PIN.dy)) }
// the same pin with its tapered body cut open where one slash (top left to bottom right) crosses it
GLYPHS['pin-off'] = { d: [...['M10 8.6V3.5H14V8.6', 'M16.5 13.5H7.5M12 13.5V21'].map((d) => rot(d, 45, PIN.k, PIN.dx, PIN.dy)), rot('M3 10.8H21', 45, PIN.k, PIN.dx, PIN.dy)] }
GLYPHS['format-painter'] = { d: BRUSH_UP.map((d) => rot(d, 45, BRUSH.k, BRUSH.dx, BRUSH.dy)) }
GLYPHS['replace'] = {
  d: [rr(3, 3.5, 9, 7, 1.5), 'M6 7h3', 'M14.5 7H17a2.5 2.5 0 0 1 2.5 2.5V11M17.5 9.3l2 2 2-2', rr(12, 14, 9, 7, 1.5), 'M15 17.5h3'],
}
GLYPHS['ltr'] = { d: LTR }
GLYPHS['rtl'] = { d: LTR.map(mirrorX) }
// an eyedropper drawn upright (bulb, collar, glass tube with a level mark, tapering tip), turned 45 degrees
GLYPHS['eyedropper'] = { d: ['M10 8.5V5a2 2 0 0 1 4 0v3.5', 'M8.5 8.5h7', 'M10 8.5v8L12 21l2-4.5v-8', 'M10 13h4'].map((d) => rot(d, 45, DROP.k, DROP.dx, DROP.dy)) }

// ---- chat feature icons: location, contacts, code and maths, SOS (round 4) ----
GLYPHS['map-pin'] = { d: ['M12 21c-3.6-3.4-6.5-6.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 14.4 15.6 17.6 12 21Z', circ(12, 10.5, 2.3)] }
// my location: a crosshair ring with four ticks and a dot
GLYPHS['locate'] = { d: [circ(12, 12, 6), 'M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5', 'M12 12h.01'] }
// navigation: the arrow pointing up and to the right, with a notch in its tail
GLYPHS['navigation'] = { d: ['M4 11.5L20 4l-7 16-2-7.5Z'] }
// contact: an address card with a person on it
GLYPHS['contact'] = { d: [rr(3.5, 3.5, 17, 17, 2.5), 'M8 2.5v2M16 2.5v2', circ(12, 10, 2.7), 'M7.5 20.5v-1.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v1.5'] }
GLYPHS['code'] = { d: ['M8.5 7l-5 5 5 5M15.5 7l5 5-5 5'] }
GLYPHS['sigma'] = { d: ['M18 7.5V5.5a1 1 0 0 0-1-1H7a.5.5 0 0 0-.4.8l4.5 5.8a2 2 0 0 1 0 2.4l-4.5 5.8a.5.5 0 0 0 .4.8h10a1 1 0 0 0 1-1v-2'] }
// SOS: a life buoy (ring with four straps)
GLYPHS['life-buoy'] = { d: [circ(12, 12, 9), circ(12, 12, 3.8), 'M5.64 5.64l3.67 3.67M14.69 9.31l3.67-3.67M14.69 14.69l3.67 3.67M9.31 14.69l-3.67 3.67'] }

export const RIBBON_IDS = Object.keys(GLYPHS)

/** The glyphs added for the menu options of the Docs ribbon (table commands, header and footer, page numbers, breaks, spacing, review menus). */
export const OPTION_IDS = RIBBON_IDS.slice(RIBBON_IDS.indexOf('insert-table-of-figures') + 1, RIBBON_IDS.indexOf('review-original') + 1)
/** Those of them that also have a 32 px large icon. */
export const OPTION_LARGE_IDS = ['delete-table', 'autofit']

/** The glyphs for the Docs right-click menu, paste options and ribbon display options. */
export const MENU_IDS = RIBBON_IDS.slice(RIBBON_IDS.indexOf('review-original') + 1, RIBBON_IDS.indexOf('pin'))

/** Round 3: the pushpin, the redrawn format painter and replace, paragraph direction and the eyedropper. */
export const ROUND3_IDS = RIBBON_IDS.slice(RIBBON_IDS.indexOf('pin'), RIBBON_IDS.indexOf('map-pin'))

/** Round 4: the chat feature icons (location, contact card, code, maths, SOS). `minus` already exists. */
export const CHAT_IDS = RIBBON_IDS.slice(RIBBON_IDS.indexOf('map-pin'))
