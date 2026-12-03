# dsh-token-usage-dsh220 — DSH 0.2.2 port

> **Community port, not the upstream release.** Original project:
> <https://github.com/hashdiana/dsh-token-usage> (MIT, version `0.1.0`, built for the DSH `0.1.x` line).

A port of the token-usage bar / details panel to the DeepSeek Harness **0.2.2-rc.5** line, with a self-painted surface, user-adjustable opacity/blur, eased hover and popover motion — **designed to be used alongside glass themes such as LM Glass**.

![Token usage bar](docs/screenshots/bar.png)
![Details panel](docs/screenshots/panel.png)
![Right-click tuning](docs/screenshots/tune.png)

## Works with LM Glass (glassmorphism theme)

LM Glass floods `--dsw-specific-sidebar-fill` to transparent and adds a backdrop blur on the composer
card. This port does not depend on that token: chips and the panel paint their own surface from
`--dsh-token-usage-surface` plus the user's opacity/blur, so they stay readable under a glass theme.

![Token usage bar under LM Glass (liquid glass)](docs/screenshots/lm-glass-bar.png)
![Details panel under LM Glass](docs/screenshots/lm-glass-panel.png)

Suggested values (right-click the bar): glass themes 70–85% opacity / 10–16px blur; pure-transparent
theme 55–70% / 8–12px; native theme 78% / 14px (defaults). Values persist in
`localStorage['dsh-token-usage:surface']`.

## Compatibility

| DSH host | Version |
| --- | --- |
| `>=0.2.2-rc.3 <0.3.0` | `0.2.2-ported.1` (this package, tested on 0.2.2-rc.5) |
| `0.1.0-rc.6 ~ 0.1.x` | upstream `0.1.0` |

## Install

```sh
npm pack
dsh plugin --profile <profile> add ./dsh-token-usage-dsh220-0.2.2-ported.1.tgz
```

Or add the local package directory from **Settings → Plugins → Add plugin**, then hard-refresh (`Ctrl+Shift+R`).

## What changed vs upstream

1. Host API: `@deepseek-ai/dsh-client-runtime/client` (removed in 0.2.x) → `@deepseek-ai/cordis` `Context`.
2. No `session` snapshot prop in 0.2.x dock entries: dropped the window-fold fallback; readings come from the four durable projections (`sessionStats`, `tokenUsage`, `contextPressure`, `contextBreakdown`).
3. `dsh.client.inject` rewritten (no `dsh-client-runtime`, adds `ui-slots`); `peers`/`engines.dsh` aligned to `0.2.2-rc.5`.
4. 0.2.2 moved the shipped composer stats into two dock entries (`activity` order 0, `usage` order 1). This port registers **the same ids and orders at `priority: -1`** to take over `activity` and blank `usage`, so the shipped row disappears instead of stacking. It also hides the host's inline `ContextMeter` ring.
5. New `surface-prefs` store, `:root` CSS variables, a right-click tuning popover in the frame-level `shell.overlay` slot, and a Settings → General row sharing the same store.
6. Surfaces are painted from an own `color-mix` layer instead of `--dsw-specific-sidebar-fill` — the key to coexisting with glass themes.
7. Motion: hover animates colour only (no movement) at 180ms `cubic-bezier(.4,0,.2,1)`; popovers ease in (180ms) and out (160ms, via a `usePresence` hook); panel edge fades are colour-only (no backdrop blur).
8. Layout: the bar is lifted off the window edge and centred in the composer dock (`--dsh-token-usage-lift`, default 6px).

## Known limits

- Chip blur can be neutralized by a theme's ancestor `backdrop-filter` (backdrop root); opacity still works. The panel and the tuning popover are unaffected.
- The details panel still renders inside the composer subtree.
- Requires `shell.overlay` (`@deepseek-ai/dsh-client-ui-layout`); without it the tuning popover simply does not appear.

## Build

```sh
pnpm install
pnpm run build
```

Chinese documentation, full attribution and the complete rationale live in [README.md](README.md). MIT — keep the upstream `LICENSE` and this attribution when redistributing.
