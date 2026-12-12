# @cove-suite/icons

## 0.6.0

### Minor Changes

- 5442256: ribbon icons for review, footnotes, arrange and references

## 0.5.1

### Patch Changes

- 0c0b708: proofing status icons

## 0.5.0

### Minor Changes

- 418837d: Large 32px ribbon icon set: 28 hand-drawn two-tone icons (outline, soft fill, one Tidewater accent) as `IconLarge*` React components, `svg/large/*.svg`, `ic_cove_lg_*` VectorDrawables and `CoveLargeIcons.*` Compose ImageVectors with a themeable accent.

## 0.4.0

### Minor Changes

- 3c18b3e: Android library via JitPack: `com.github.cove-suite:cove-kit:icons-v<version>` (repo-level coordinate while there is one Android module; AAR with the VectorDrawables and Compose ImageVectors). The Kotlin package is now `dev.cove.kit.icons` (was `com.cove.chat.ui.icons`). The Android sources moved out of the npm package to `android/icons` in the repo, so `android/` is no longer shipped on npm. Drawable names are unchanged (`ic_cove_*`, `ic_cove_std_*`); they now tint with `?android:attr/colorControlNormal` so the library needs no AppCompat.

## 0.3.0

### Minor Changes

- ff1b239: Add Word ribbon icons; tintable highlighter

## 0.2.0

### Minor Changes

- 4eefded: Add text-color, highlighter and remove-formatting icons; ship android/ outputs

## 0.1.0

### Minor Changes

- 462b96e: First release of the Cove kit: the icon pack (standard and doodle styles), the design tokens with a Tailwind preset and per-product themes, and the shared UI components from Cove Chat.
