# cove-kit backlog

Found while moving Cove Docs onto 0.1.0 (2026-12-11):

- Export `DoodleSvg` (the doodle frame) from `@cove-suite/ui`; `DoodleProps` should also accept `className` and `style`. Today EmptyState takes illustrations but nothing in the kit builds one.
- Move `ModalShell`, `ConfirmModal` and `SegmentedTabs` into the kit (Docs keeps local copies; Chat has the originals).
- Radix peers are not installed by consumers automatically: list them as `dependencies` (or document the full install line).
- `"use client"` is stripped by the tsup bundle (harmless for Vite apps; matters only for Next.js).
- npm shows the placeholder description from the staged `0.0.0-stage` version until the next publish.
- Docs dark neutrals moved slightly (kit `214 35% 8%` vs Docs `213 46% 9%`); decide whether `docs.css` should override neutrals too.

- ContextMenuItem / ContextMenuSubTrigger / DropdownMenuItem: no icon column. Icons render at their own size (24 px next to 14 px text), touch the label, and items without an icon start further left than items with one. Cove Docs works around it with a local fixed 16 px icon slot (`Ico` in clients/web/src/editor/menus/SheetContextMenu.tsx) and `ps-8` on shortcuts; the kit should do both (an `icon` prop or a reserved 16 px column, label always in the same column, shortcut with a minimum gap).

- Large two-tone icons missing for the Cove Docs Review tab (Comments group): delete comment, show comments, previous comment, next comment (like IconLargeNewComment and IconLargeComment). Docs uses standard 20 px icons in a large button frame until they exist.
