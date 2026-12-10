# @cove-suite/ui

The shared React components of the Cove apps (from Cove Chat's web client): Radix primitives styled with Tailwind and the Cove tokens. Same APIs and classes as in Chat.

```
npm i @cove-suite/ui @cove-suite/icons @cove-suite/tokens react react-dom sonner \
  @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-context-menu @radix-ui/react-dialog \
  @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-popover @radix-ui/react-progress \
  @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider \
  @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-tooltip
```

React, Radix, `sonner`, `@cove-suite/icons` and Tailwind are peer dependencies; the kit does not bundle them.

## Tailwind setup (Tailwind 3)

The components carry Tailwind class names, so your Tailwind must scan the built package and use the kit's preset:

```js
// tailwind.config.js
module.exports = {
  presets: [require('@cove-suite/tokens/preset')],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@cove-suite/ui/dist/**/*.js', // with pnpm this resolves through the symlink
  ],
}
```

```css
/* app CSS */
@import '@cove-suite/tokens/tokens.css';
@import '@cove-suite/tokens/docs.css'; /* your product colour */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Add `class="light"` or `class="dark"` to `<html>`.

```tsx
import { Button, Dialog, DialogContent, DialogTitle, Toaster } from '@cove-suite/ui'
```

## Components

avatar, badge, button, card, checkbox, context-menu, count-badge, dialog, dropdown-menu, empty-state, form-field,
grouped-list, icon-button, input, label, list-row, native-select, popover, progress, scroll-area, search-field, select,
separator, sheet, skeleton, slider, sonner (`Toaster`), switch, tabs, textarea, tooltip, and the `cn` helper.

### Differences from Cove Chat (app code became props)

- `DialogContent` / `SheetContent`: new `closeLabel` prop (default `"Close"`) replaces Chat's i18n lookup of `common.close`.
- `Toaster`: takes sonner's `theme` prop (default `"system"`) instead of reading Chat's store; pass `theme="light" | "dark"`.
- `ScrollArea`: follows `<html dir>` unless `dir` is passed, instead of Chat's layout-direction setting.
- `EmptyState`: `illustration` is any component taking an optional `surface`; Chat's doodle set stays in Chat.

Not included (Chat-specific or not generic enough): `LoadingScreen`, `GooLoader*`, `calendar`, `resizable`, `overlay-scrollbar`, and the date/time pickers, modal-shell, segmented-tabs, setting-row and settings-group composites.

## Preview

`packages/ui/preview` is a Vite app showing every component (`?mode=dark` for dark). Screenshots: `qa/preview-light.png`, `qa/preview-dark.png`.
