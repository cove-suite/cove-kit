# Contributing to Cove Kit

## Setup

Node 24, pnpm 11 (`corepack enable`), then `pnpm install`. Run `pnpm build && pnpm test && pnpm typecheck && pnpm icons:check` before you push; CI runs the same.

## Adding a changeset

Every PR that changes a published package (`icons`, `tokens`, `ui`) needs a changeset:

```
pnpm changeset
```

Pick the packages, then the bump, and write one plain sentence for the changelog. Commit the generated `.changeset/*.md` with the PR.

- **patch**: bug fix, no API change.
- **minor**: new component, prop, icon or token; backwards compatible.
- **major**: a breaking change (a removed or renamed prop, component, icon id or CSS variable, a changed default). A breaking component API is always a major.

Changes that touch nothing published (CI, docs, the preview app) need no changeset.

## How a release happens

1. A PR with a changeset merges to `main`.
2. The Release workflow opens (or updates) a **Version packages** PR that bumps versions and writes the changelogs.
3. Merging that PR publishes the new versions to npm (public registry, scope `@cove-suite`, with provenance) and tags them `@cove-suite/<pkg>@x.y.z`.

A plain push to `main` never publishes. Publishing needs the `NPM_TOKEN` repository secret; without it the publish step is skipped with a notice.

## How products upgrade

Products pin exact versions. When a release lands, Dependabot or Renovate opens an upgrade PR in each product; that product's own CI and UI check gate it. Read the changelog first: a major means a code change in the product.

## Icons

The icon pack is generated. Edit `packages/icons/scripts/` or the sources in `packages/icons/source/`, run `pnpm --filter @cove-suite/icons build`, and commit the regenerated files; `pnpm icons:check` fails when they are stale. See `packages/icons/README.md`.

## Components

Keep the API and Tailwind classes of a component identical to Cove Chat's unless the change is deliberate (then it is a changeset with the right bump). Components must not import app code (stores, i18n, product types): take text and behaviour as props.
