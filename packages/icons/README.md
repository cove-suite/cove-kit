# @cove-suite/icons

The Cove icon pack: two styles, one source of truth, four outputs.

- **standard** (the default): Lucide's stroke icons (ISC, see `NOTICE`) for the same 187 names. Strokes are kept: `stroke=currentColor`, width 2, round caps/joins; `strokeWidth` and `absoluteStrokeWidth` work like lucide-react.
- **doodle**: the hand-drawn filled outlines (everything below describes how they are made).

Every output exists for both styles. Standard files are `svg/standard/<id>.svg`, `ic_cove_std_<id_snake>.xml`, `CoveStandardIcons.<Pascal>`.

| Output | Where | Use |
| --- | --- | --- |
| SVG | `svg/<id>.svg` | 24x24, `fill="currentColor"`, one filled path each |
| React | `src/` (`IconSend`, ...) | tree-shakeable ESM, typed, `sideEffects: false` |
| Android drawables | `android/icons/src/main/res/drawable/ic_cove_<id_snake>.xml` (repo root) | VectorDrawable, tinted by `?android:attr/colorControlNormal` |
| Compose | `android/icons/src/main/kotlin/dev/cove/kit/icons/CoveIcons.kt` (package `dev.cove.kit.icons`) | `CoveIcons.Send` (`ImageVector`, built once, cached) |

Review everything at `preview.html` (every icon at 16/20/24/32 px, light/dark, RTL toggle).

## Build

```
pnpm install
pnpm build      # regenerate every output (node scripts/build.mjs)
pnpm test       # outputs are up to date + tsc + render checks
```

The Android outputs are generated into the Gradle library at `android/` in the repo root (committed; `pnpm test` checks they are up to date) and published as an AAR through JitPack.
`sync-web.mjs`, `codemod-lucide.mjs` and `coverage.mjs` are Cove Chat app tooling (they rewrite and audit Chat's own sources), so they stay in the Cove Chat repo and are not part of the kit.

Set `npm_config_manage_package_manager_versions=false` if pnpm complains about the packageManager field.

The build is deterministic: `pnpm check` fails when anything generated is stale, so CI can guard it.

## How the art is made

- `source/sheet-*.svg` are the Recraft vector sheets (4x4 grids, see `NOTES.md` there). `scripts/extract.mjs`
  splits them into cells; each cell is composed (ink united, white holes subtracted), scaled to a 20 px box
  (2 px padding), and thickened/thinned to a consistent ~1.75 px visual stroke (a few busy icons use 1.2-1.6, see `TW`
  in `scripts/icons.mjs`). Rotated/mirrored variants (arrows, chevrons, forward, login, end-call, more-vertical...) come from the same cells.
- `scripts/hand.mjs` holds the icons authored by hand (centre-lines at 1.75 px with round caps, the same low-frequency wobble)
  where a sheet was wrong or missing. The output is flattened to one filled path, optimised with svgo (multipass, 2 decimals).
- `scripts/icons.mjs` is the registry (id, source cell, options, direction flag); `scripts/mapping.mjs` maps lucide/Material names.

## React

```tsx
import { IconSend, IconBell } from '@cove-suite/icons'
<IconSend size={18} className="text-muted" />            // decorative: aria-hidden
<IconBell aria-label="Notifications" />                   // exposed to screen readers
<IconBell title="Notifications" />                        // renders <title>
```

Props match how lucide-react is used in client-web: `size` (default 24), `className`, `color` (fill, default `currentColor`), any SVG prop, `ref`.
`strokeWidth` / `absoluteStrokeWidth` / `weight` are accepted and ignored by the doodle style (see Weight below). Per-icon modules are also importable: `@cove-suite/icons/icons/send`.

### Weight

The standard style has two weights: `weight="regular"` (default, stroke 2) and `weight="light"` (stroke 1.5 on the 24 grid, which is 1 px at 16 px, like Word's menu glyphs; solid fills are softened to 45% so they do not outweigh the strokes).
An explicit `strokeWidth` always wins over `weight`. Large (32 px) icons take the same prop: regular 1.5, light 1.1.
Doodle icons are filled outlines baked from hand-drawn sheets (only some have centre-lines), so they have a single weight and ignore `weight`.

```tsx
<IconPaste size={16} weight="light" />
```

Directional icons (arrows, chevrons, send, reply, list, login...) mirror in RTL via one CSS variable. Add once to the app CSS:

```css
[dir='rtl'] { --cove-dir: -1; }
```

## Switching style

React: every `IconX` renders the active style; both paths live in each icon's module, so tree-shaking still drops unused icons.

```ts
import { setCoveIconStyle } from '@cove-suite/icons'
setCoveIconStyle('doodle') // or 'standard' (default); mounted icons update
```

Android (generated; the pack touches no app UI): `CoveStyledIcons.Send` returns the standard or hand-drawn ImageVector from `LocalCoveIconStyle`.

```kotlin
CompositionLocalProvider(LocalCoveIconStyle provides if (handDrawn) CoveIconStyle.Doodle else CoveIconStyle.Standard) {
    Icon(CoveStyledIcons.Send, contentDescription = null)
}
```

XML users pick `ic_cove_std_send` or `ic_cove_send` themselves. `CoveIcons` (doodle) and `CoveStandardIcons` stay usable directly.

## Android

Published through [JitPack](https://jitpack.io) as an AAR (minSdk 26, Compose via `compose-ui-graphics`). The repo has one published Android module, so JitPack serves it under the repo-level coordinate `com.github.cove-suite:cove-kit:<tag>`. If a second Android module is added, the coordinate switches to the multi-module form `com.github.cove-suite.cove-kit:<module>:<tag>`; plan future modules (and consumers) accordingly. The tag is `icons-v<version>` (the release also pushes it; the `@cove-suite/icons@x.y.z` Changesets tags are not valid JitPack versions).

```kotlin
// settings.gradle.kts
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven("https://jitpack.io")
    }
}

// app/build.gradle.kts
dependencies {
    implementation("com.github.cove-suite:cove-kit:icons-v0.3.0")
}
```

```kotlin
import dev.cove.kit.icons.CoveIcons
import dev.cove.kit.icons.R

Icon(CoveIcons.Send, contentDescription = null)              // preferred: no XML inflation
Icon(painterResource(R.drawable.ic_cove_send), contentDescription = null)
```

Resource ids live in the library's own `R` class (`dev.cove.kit.icons.R`; apps with `android.nonTransitiveRClass=true` must import it). Every drawable is prefixed `ic_cove_` / `ic_cove_std_`, so none clash with app resources. Build locally with `cd android && ./gradlew :icons:assembleRelease`.

Directional icons are `autoMirrored` in both forms. XML icons tint via `?android:attr/colorControlNormal`.

## Tinting a part (text-color)

`text-color` (`IconTextColor`) is an "A" over a bar. The bar is its own path with `data-part="swatch"`, in both styles, so an app can show the chosen colour on it and leave the A alone:

```css
/* doodle: the bar is filled; standard: the bar is a stroke */
[data-part='swatch'] { fill: var(--picked, currentColor); stroke: var(--picked, currentColor); }
```

Or inline: `<IconTextColor style={{ '--picked': '#d33' } as CSSProperties} />`. The standard style has `fill="none"` on the root, so only set `stroke` there; the doodle style only needs `fill`. Setting both is harmless because `fill` on a stroke-only path would fill nothing visible (a straight line has no area).
On Android the same path is named `swatch` in the VectorDrawable (`android:name`) and in the ImageVector; the generated icons are single-tint, so draw your own bar there if you need a colour.

## Name mapping

`mapping.json` is the table for the later swap, applied mechanically:

- `lucide`: lucide-react export -> Cove id (`"Trash2": "trash"`)
- `material`: Material icon name without style prefix -> Cove id (`"Schedule": "clock"`). `"Filled.PlayArrow"`, `"Filled.Bookmark"`, `"Filled.Circle"` map to the filled glyphs (`play-filled`, `bookmark-filled`, `dot`).
- `icons`: Cove id -> `react` component, `svg` path, `drawable` name, `kotlin` property, `directional` flag

Component name = `Icon` + PascalCase(id); drawable = `ic_cove_` + snake_case(id); Kotlin = PascalCase(id).
A few lucide/Material names share one Cove icon (for example `Send` and `SendHorizontal`, `Globe` and `Public`).

## Large icons (32 px ribbon set)

A separate, hand-drawn set for big ribbon buttons (not the 24 px icons scaled up). 32x32 grid, 1.5 px outline in `currentColor`, a soft fill (`data-part="fill"`, currentColor at 0.12) and at most one accent detail (`data-part="accent"`, a stroke, a 0.24 tint or a solid; default the Tidewater accent). No gradients or shadows. Icons: paste, page-break, link, word-count, zoom, zoom-100, page-width, formatting-marks, table, picture, comment, new-comment, header, footer, page-number, margins, orientation, size, columns, blank-page, spelling, track-changes, find, replace, text-box, shapes, symbol, equation. Only `comment` and `new-comment` mirror in RTL (`--cove-dir`); documents and symmetric arrows do not.

| Output | Name |
| --- | --- |
| SVG | `svg/large/<id>.svg` (accent: `style` var, hex attribute fallback) |
| React | `IconLargePaste`, ... (`size` default 32, `color` = ink, `accent` = any CSS colour) |
| Drawable | `ic_cove_lg_<id_snake>` (ink = `colorControlNormal`, accent = `@color/cove_large_icon_accent`, no `android:tint`) |
| Compose | `CoveLargeIcons.Paste(ink, accent)` returns a cached two-tone `ImageVector` |

The accent resolves to `--cove-accent`, else `hsl(var(--doodle-accent))`, else `#E28168`:

```css
.ribbon { --cove-accent: hsl(var(--doodle-accent)); }   /* or any colour */
[data-part='accent'] { /* tint or restyle the accent only */ }
```

```kotlin
Icon(CoveLargeIcons.Paste(ink = LocalContentColor.current, accent = LocalCoveLargeIconAccent.current),
    contentDescription = null, tint = Color.Unspecified)  // Unspecified keeps the two tones
```

QA sheets: `qa/large-icons-{light,dark}.png` (and `@2x`), made by `node scripts/qa-large-icons.mjs`.
