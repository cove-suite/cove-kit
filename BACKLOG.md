# cove-kit backlog

Found while moving Cove Docs onto 0.1.0 (2026-12-11):

- Export `DoodleSvg` (the doodle frame) from `@cove-suite/ui`; `DoodleProps` should also accept `className` and `style`. Today EmptyState takes illustrations but nothing in the kit builds one.
- Move `ModalShell`, `ConfirmModal` and `SegmentedTabs` into the kit (Docs keeps local copies; Chat has the originals).
- Radix peers are not installed by consumers automatically: list them as `dependencies` (or document the full install line).
- `"use client"` is stripped by the tsup bundle (harmless for Vite apps; matters only for Next.js).
- npm shows the placeholder description from the staged `0.0.0-stage` version until the next publish.
- Docs dark neutrals moved slightly (kit `214 35% 8%` vs Docs `213 46% 9%`); decide whether `docs.css` should override neutrals too.
