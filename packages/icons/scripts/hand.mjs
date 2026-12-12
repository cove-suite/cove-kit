// Hand-authored icons: the ones the sheets got wrong or lacked. Drawn as centre-lines on the 24 grid
// (2px padding, stroke 1.75), outlined with round caps/joins, then given the same low-frequency wobble as the sheets.
import { S, F, U, sub, xf, slash, W } from './kit.mjs'
import { GLYPHS } from './ribbon-glyphs.mjs'

const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`
// four-point sparkle, concave sides
const spark = (cx, cy, r, k = 0.28) =>
  `M${cx} ${cy - r}Q${cx + r * k} ${cy - r * k} ${cx + r} ${cy}Q${cx + r * k} ${cy + r * k} ${cx} ${cy + r}Q${cx - r * k} ${cy + r * k} ${cx - r} ${cy}Q${cx - r * k} ${cy - r * k} ${cx} ${cy - r}z`
const rrect = (x, y, w, h, r) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`

// a small digit 2 whose top-left is at (x, y), about 6 wide x 6.5 tall
const TWO = (x, y) => `M${x} ${y + 1.8}c.2-1.1 1-1.8 2.1-1.8 1.2 0 2 .7 2 1.8 0 .9-.5 1.5-1.3 2.2L${x} ${y + 6.5}h4.3`

export const HAND = [
  ['align-left', () => S('M3.5 5.5h17M3.5 10h11M3.5 14.5h17M3.5 19h12')],
  ['align-center', () => S('M3.5 5.5h17M7 10h10M3.5 14.5h17M6.5 19h11')],
  ['align-right', () => S('M3.5 5.5h17M9.5 10h11M3.5 14.5h17M8.5 19h12')],
  ['align-justify', () => S('M3.5 5.5h17M3.5 10h17M3.5 14.5h17M3.5 19h17')],
  ['table', () => S(rrect(3.5, 4.5, 17, 15, 2.5) + 'M3.5 9.5h17M3.5 14.5h17M9.2 4.5v15M14.8 4.5v15')],
  // H with a small 1 (the sheet's heading cell read as a malformed H)
  ['heading', () => S('M3.8 5v14M12.2 5v14M3.8 12h8.4M16.6 11.2l3-2v9.6')],
  // text colour: a capital A over a thick bar; the bar is a separate part (data-part="swatch", see HAND_PARTS) that apps tint
  ['text-color', () => S('M5.8 15.2L12 3.8l6.2 11.4M8.2 11h7.6')],
  // highlighter: a chisel marker drawn upright, turned 45 degrees; the stroke under its tip is a separate part (data-part="swatch")
  ['highlighter', () => xf(U(S(rrect(9.2, 2.5, 5.6, 8.5, 1.4)), S('M9.8 11l1.4 4.5h1.6l1.4-4.5')), { rot: 45, around: [12, 9], dy: 2 })],
  // clear formatting: an italic-leaning T (no foot) with a separate x at the lower right
  ['remove-formatting', () => U(S('M3.5 4.5h13M10.3 4.5L6.6 19.5'), S('M13.2 12.8l8 8M21.2 12.8l-8 8'))],
  // ---- Word ribbon icons ----
  // paste: clipboard with its clip and two lines of text
  ['paste', () => U(S('M8.5 5H7a2.5 2.5 0 0 0-2.5 2.5v11A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 17 5h-1.5'), S(rrect(8.5, 3, 7, 4, 1.2)), S('M8.5 12h7M8.5 16h4.5'))],
  // format painter: a paintbrush (handle, ferrule band, bristle head with two bristle lines), turned 45 degrees
  [
    'format-painter',
    () =>
      xf(
        U(
          S(rrect(10.4, 2.8, 3.2, 5.7, 1.2)),
          S(rrect(8.4, 8.5, 7.2, 3.2, 0.8)),
          S('M8.8 11.7L7.6 16Q7.8 19.5 12 21.5Q16.2 19.5 16.4 16L15.2 11.7'),
          S('M10.3 14.4v3.6M13.7 14.4v3.6'),
        ),
        { rot: 45, around: [12, 12] },
      ),
  ],
  // subscript / superscript: an x with a small 2 low-right / high-right
  ['subscript', () => U(S('M3.8 4.5l8.2 10.5M12 4.5L3.8 15'), S(TWO(15.6, 14.6)))],
  ['superscript', () => U(S('M3.8 9l8.2 10.5M12 9L3.8 19.5'), S(TWO(15.6, 3.2)))],
  // grow / shrink font: a capital A with an up / down arrow
  ['grow-font', () => U(S('M3.5 19.5L9 6l5.5 13.5M5.4 15h7.2'), S('M18.6 12.5v-8M15.8 7.3l2.8-2.8 2.8 2.8'))],
  ['shrink-font', () => U(S('M3.5 19.5L9 6l5.5 13.5M5.4 15h7.2'), S('M18.6 4.5v8M15.8 9.7l2.8 2.8 2.8-2.8'))],
  // line spacing: lines with an up/down arrow beside them
  ['line-spacing', () => U(S('M5.5 4.5v15M2.9 7.1l2.6-2.6 2.6 2.6M2.9 16.9l2.6 2.6 2.6-2.6'), S('M12 6.5h9M12 12h9M12 17.5h9'))],
  // replace: two boxes with an arrow each way between them
  [
    'replace',
    () => {
      const arrow = S('M10 6.8h4.7A2.3 2.3 0 0 1 17 9.1v2.4M14.8 9.3L17 11.5l2.2-2.2')
      return U(S(rrect(3.5, 3.5, 6.5, 6.5, 1.4)), S(rrect(14, 14, 6.5, 6.5, 1.4)), arrow, xf(arrow, { rot: 180, around: [12, 12] }))
    },
  ],
  // select all: a dashed square with lines of text inside
  [
    'select-all',
    () =>
      U(
        S('M3.5 8V6A2.5 2.5 0 0 1 6 3.5h2M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2'),
        S('M11 3.5h2M11 20.5h2M3.5 11v2M20.5 11v2'),
        S('M8 9.5h8M8 14.5h5.5'),
      ),
  ],
  // page break: two half pages with a dashed line between them
  ['page-break', () => U(S('M5.5 9.5v-4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v4M5.5 14.5v4a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-4'), S('M2.8 12h3M9.4 12h2M12.6 12h2M18.2 12h3'))],
  // proofing status: an open book with a check (nothing wrong) or a cross (something is misspelled)
  ['proofing-ok', () => U(S('M12 7.2v13.3M3.5 18.2a1 1 0 0 1-1-1V4.2a1 1 0 0 1 1-1h4.8a3.8 3.8 0 0 1 3.7 3.7 3.8 3.8 0 0 1 3.7-3.7h4.8a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5.7a2.9 2.9 0 0 0-2.8 2.8 2.9 2.9 0 0 0-2.8-2.8z'), S('M14.6 10.4l1.9 1.9 3.4-3.8'))],
  ['proofing-errors', () => U(S('M12 7.2v13.3M3.5 18.2a1 1 0 0 1-1-1V4.2a1 1 0 0 1 1-1h4.8a3.8 3.8 0 0 1 3.7 3.7 3.8 3.8 0 0 1 3.7-3.7h4.8a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5.7a2.9 2.9 0 0 0-2.8 2.8 2.9 2.9 0 0 0-2.8-2.8z'), S('M15 8.6l4 4M19 8.6l-4 4'))],
  // pilcrow: the paragraph mark
  ['pilcrow', () => S('M16 4.2v15.6M12 4.2v15.6M12 4.2H8.6a4.2 4.2 0 0 0 0 8.4H12M12 4.2h4')],
  // word count: "a" and "b" over a bracket
  [
    'word-count',
    () => U(S(circ(7.2, 11, 3)), S('M10.2 8v6'), S(circ(16.8, 11, 3)), S('M13.8 6v8'), S('M21.3 16.8v.9c0 .6-.5 1.1-1.1 1.1H3.8c-.6 0-1.1-.5-1.1-1.1v-.9')),
  ],
  // change case: a capital A beside a small a
  ['change-case', () => U(S('M3 18.5L8 5.5l5 13M4.9 14h6.2'), S(circ(17.2, 15.3, 2.8)), S('M20 12.5v6.1'))],
  // dialog launcher: the small corner arrow on a ribbon group
  ['dialog-launcher', () => U(S(rrect(3.5, 3.5, 17, 17, 2.5)), S('M8.5 8.5l7 7M15.5 10.5v5h-5'))],
  // Review, Footnotes, Arrange and References ribbon icons: shared centre-lines in ribbon-glyphs.mjs
  ...Object.entries(GLYPHS).map(([id, g]) => [id, () => U(...g.d.map((d) => S(d)), ...(g.fill ?? []).map((d) => F(d)))]),
  ['filter', () => S('M3.5 6h17M7 12h10M10.5 18h3')],
  ['panel-right', () => S(rrect(3.5, 4.5, 17, 15, 2.5) + 'M14.5 4.5v15')],
  ['panel-right-close', () => S(rrect(3.5, 4.5, 17, 15, 2.5) + 'M14.5 4.5v15M7.5 9.5l2.5 2.5-2.5 2.5')],
  [
    'plane',
    () =>
      S(
        'M12 2.8c.9 0 1.5.8 1.5 1.8v4.7l7.3 4.6v1.9l-7.3-2.1v3.3l1.9 1.5v1.5L12 19.3l-3.4 1v-1.5l1.9-1.5v-3.3l-7.3 2.1v-1.9l7.3-4.6V4.6c0-1 .6-1.8 1.5-1.8z',
      ),
  ],
  ['sparkles', () => U(S(spark(10, 13, 6.8)), S(spark(18.2, 6.2, 3)), S(spark(18, 18.2, 2.5)))],
  [
    'eraser',
    () =>
      U(
        S('M4.2 15.4L14.9 4.7a2 2 0 0 1 2.8 0l2.6 2.6a2 2 0 0 1 0 2.8L10.7 19.7H6.9l-2.7-2.7a1.9 1.9 0 0 1 0-1.6z'),
        S('M8.3 11.5l6.2 6.2'),
        S('M12.5 20.5h8'),
      ),
  ],
  [
    'system-update',
    () => S(rrect(6.5, 2.8, 11, 18.4, 2.2) + 'M12 7.5v7.2M9 12l3 3 3-3'),
  ],
  [
    'image',
    () => U(S(rrect(3.5, 4.5, 17, 15, 2.5)), S('M3.8 16.5l4.6-4.4 3.6 3.6 2.6-2.6 5.5 4.8'), S(circ(8.3, 8.8, 1.5))),
  ],
  [
    'screen-share',
    (get) =>
      U(
        get('monitor'),
        S('M12 14.6V8.4M9.3 10.9L12 8.2l2.7 2.7'),
      ),
  ],
  [
    'phone-call',
    (get) => U(xf(get('phone'), { scale: 0.8, dx: -2.4, dy: 2.2 }), S('M14.8 4.6a5.4 5.4 0 0 1 4.6 4.6M14.2 8.3a2 2 0 0 1 1.5 1.5')),
  ],
  ['bell-off', (get) => slash(get('bell'), 4.2, 3.8, 19.8, 20.2)],
  ['pin-off', (get) => slash(get('pin'), 4.2, 3.8, 19.8, 20.2)],
  ['headphone-off', (get) => slash(get('headphones'), 4.2, 3.8, 19.8, 20.2, 0.9)],
  [
    'lock-open',
    () => U(S(rrect(4.5, 10.5, 15, 10, 2.2)), S('M8 10.5V7.2a4 4 0 0 1 7.6-1.7'), S('M12 14.8v2.2')),
  ],
  ['check-check', () => S('M2.8 12.8l4.4 4.4L16 8.2M10.8 16l1.2 1.2 9.2-9.2')],
  [
    'user-check',
    () => U(S(circ(10, 7.6, 3.6)), S('M3.3 20.2c.4-3.6 3-5.8 6.7-5.8.9 0 1.7.1 2.5.4'), S('M14.6 17.6l2.4 2.4 4.4-4.6')),
  ],
  [
    'file-video',
    (get) => U(get('file'), S('M10 12.2l4.6 2.7-4.6 2.7z')),
  ],
  [
    'file-audio',
    (get) => U(get('file'), S(circ(10.4, 17, 1.3) + 'M11.7 17v-5l3.6-.9v4.4' + circ(14, 15.5, 1.3))),
  ],
  [
    'file-image',
    (get) => U(get('file'), S('M7.5 18.5l3-3 2 2 1.8-1.8 2.2 2.4'), S(circ(10, 12.6, 0.9))),
  ],
  [
    'file-spreadsheet',
    (get) => U(get('file'), S('M8 13h8M8 16.5h8M12 11v8')),
  ],
  [
    'film',
    () => S(rrect(3.5, 3.5, 17, 17, 2) + 'M8 3.5v17M16 3.5v17M3.5 8.5H8M3.5 12H8M3.5 15.5H8M16 8.5h4.5M16 12h4.5M16 15.5h4.5'),
  ],
  ['dumbbell', () => S('M6.4 6.6v10.8M3.2 9v6M17.6 6.6v10.8M20.8 9v6M6.4 12h11.2')],
  [
    'folder-open',
    () =>
      S(
        'M4 19V6.2c0-.7.6-1.2 1.2-1.2h4l2 2.3h6.3c.7 0 1.2.5 1.2 1.2V10M3.6 19.2l2.3-8.1c.2-.6.7-1 1.3-1h13.2c.8 0 1.3.7 1.1 1.4l-2.2 7.2c-.2.6-.7 1-1.4 1H3.6z',
      ),
  ],
  [
    'flip-horizontal',
    () => S('M12 3.5v2.5M12 9.5v2M12 14v2M12 18.5V20.5M8.2 7.5v9.5H3.6zM15.8 7.5v9.5h4.6z'),
  ],
  ['maximize-2', () => S('M14.5 4h5.5v5.5M9.5 20H4v-5.5M20 4l-7 7M4 20l7-7')],
  [
    'minimize',
    () =>
      S(
        'M8 3.6v2.9A1.6 1.6 0 0 1 6.4 8.1H3.6M16 3.6v2.9a1.6 1.6 0 0 0 1.6 1.6h2.8M8 20.4v-2.9a1.6 1.6 0 0 0-1.6-1.6H3.6M16 20.4v-2.9a1.6 1.6 0 0 1 1.6-1.6h2.8',
      ),
  ],
  ['minimize-2', () => S('M4 14.5h5.5V20M20 9.5h-5.5V4M14.5 9.5L21 3M3 21l6.5-6.5')],
  ['ratio', () => S(rrect(3.5, 5.5, 17, 13, 2) + 'M7.5 13.5v-3.2h3.2M16.5 10.5v3.2h-3.2')],
  [
    'repeat',
    () =>
      S(
        'M17 3.5l3.5 3.5-3.5 3.5M20.5 7H7.5A3.5 3.5 0 0 0 4 10.5V12M7 20.5L3.5 17 7 13.5M3.5 17h13a3.5 3.5 0 0 0 3.5-3.5V12',
      ),
  ],
  [
    'repeat-1',
    () =>
      S(
        'M17 3.5l3.5 3.5-3.5 3.5M20.5 7H7.5A3.5 3.5 0 0 0 4 10.5V12M7 20.5L3.5 17 7 13.5M3.5 17h13a3.5 3.5 0 0 0 3.5-3.5V12M11 10.2l1.6-1.1v6.6',
      ),
  ],
  ['square-slash', () => S(rrect(3.5, 3.5, 17, 17, 2.5) + 'M8 16L16 8')],
  ['circle-arrow-down', () => S(circ(12, 12, 8.6) + 'M12 7.6v8.4M8.6 12.6l3.4 3.4 3.4-3.4')],
  ['corner-down-left', () => S('M20 4.5v8a2 2 0 0 1-2 2H4.5M9 9.6l-4.6 4.6 4.6 4.6')],
  ['corner-up-left', () => S('M20 19.5v-8a3 3 0 0 0-3-3H5M9.6 3.8L4.8 8.5l4.8 4.7')],
  ['corner-up-right', () => S('M4 19.5v-8a3 3 0 0 1 3-3h12M14.4 3.8l4.8 4.7-4.8 4.7')],
  ['download', () => S('M12 3.5v12M7 11l5 5 5-5M4.5 20.5h15')],
  ['upload', () => S('M12 16V4M7 8.6l5-5 5 5M4.5 20.5h15')],
  [
    'queue-music',
    () => S('M3.5 6h11M3.5 11h11M3.5 16h6' + circ(15.4, 17.6, 2) + 'M17.4 17.6V8.4l3.6 1.4'),
  ],
  [
    'shapes',
    () => U(S('M9.3 3.6l3.7 6.7H5.6z'), S(rrect(3.6, 14, 7, 6.6, 1.2)), S(circ(17, 17.2, 3.6)), S('M15.5 3.6h5v5h-5z')),
  ],
  ['dot', () => F(circ(12, 12, 4.5))],
  ['play-filled', () => U(S('M8 5.6v12.8l10.4-6.4z'), F('M8 5.6v12.8l10.4-6.4z'))],
  ['bookmark-filled', () => U(S('M6.8 4.6h10.4v15.8L12 16l-5.2 4.4z'), F('M6.8 4.6h10.4v15.8L12 16l-5.2 4.4z'))],
]

/** Parts of a hand icon that stay separate paths so apps can tint them (rendered with data-part=<name>, after the body). */
export const HAND_PARTS = {
  'text-color': { swatch: () => S('M4.5 20.2h15', 3) },
  highlighter: { swatch: () => S('M4.5 20.6h10.5', 3) },
}

export const HAND_SEED = (name) => [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 17
