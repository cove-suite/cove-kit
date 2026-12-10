# Cove Kit

Shared tokens, icons and UI components for the Cove apps (Cove Chat, Cove Docs and the rest of the suite).

| Package | What it is |
| --- | --- |
| [`@cove-suite/tokens`](packages/tokens) | Design tokens (CSS variables, light and dark), per-product primary colours, a Tailwind 3 preset |
| [`@cove-suite/icons`](packages/icons) | The Cove icon pack: standard and doodle styles, React components, SVGs, generator and Recraft sources |
| [`@cove-suite/ui`](packages/ui) | Shared React components (Radix + Tailwind), taken from Cove Chat's web client |

Products never copy kit code: they depend on released versions and pin them exactly (`"@cove-suite/ui": "1.4.2"`).
A change to the kit touches no product until that product opens its own upgrade PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Develop

Node 24 and pnpm 11 (`corepack enable`).

```
pnpm install
pnpm build        # every package
pnpm test
pnpm typecheck
pnpm icons:check  # generated icon files are up to date
```

The UI preview app (light and dark, every component) is `packages/ui/preview`: `pnpm --filter @cove-suite/ui-preview dev`.

## Licence

Same licence as Cove Chat: the Cove Community License, see [LICENSE](LICENSE). Third-party notices for the icon pack are in `packages/icons/NOTICE`.
