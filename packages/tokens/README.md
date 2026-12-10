# @cove-suite/tokens

Design tokens for the Cove apps: CSS variables (light and dark), per-product primary colours and a Tailwind 3 preset.

```
npm i @cove-suite/tokens
```

## Use

```css
/* app CSS */
@import '@cove-suite/tokens/tokens.css';
@import '@cove-suite/tokens/docs.css'; /* your product's primary colour; chat.css, docs.css, sheets.css, slides.css */
```

```js
// tailwind.config.js (Tailwind 3)
module.exports = {
  presets: [require('@cove-suite/tokens/preset')],
  content: ['./src/**/*.{ts,tsx}', './node_modules/@cove-suite/ui/dist/**/*.js'],
}
```

Set `class="dark"` or `class="light"` on `<html>`; the base file defaults to dark. Colours are HSL triplets (`--primary: 211 48% 44%`) used as `hsl(var(--primary))`; the preset maps them to the colour names Cove Chat uses (`bg-primary`, `text-muted-foreground`, `border-border`, ...).

Product theme files override only `--primary`, `--primary-foreground`, `--ring` and `--link`, and must load after `tokens.css`:

| File | Colour |
| --- | --- |
| `chat.css` | Cove Chat blue |
| `docs.css` | Ink Blue |
| `sheets.css` | `#23805A` green |
| `slides.css` | `#D2603A` coral (`#A8452A` for text-sized buttons and links) |

The tokens carry Chat's messenger-specific variables (message bubbles, mentions, doodle colours) as well, so the preset is identical to Chat's. The `--emoji-font` variable in Chat's font stack is left out: the preset's `font-sans` has no emoji slot.
