# AGENTS.md

YOUreka SIDA — a mobile-first coded UX prototype: one shared shell hosting multiple products
(PayIQue, ClinIQx) plus a **Component Lab** that audits candidate components.

## Commands

- `npm run dev` — dev server
- `npm run check` — the verification gate: `svelte-check` (types + a11y). Must end **0 errors / 0 warnings**.
- `npm run build` — production build (run after `check` to confirm the bundler is clean)
- `npm run preview` — serve the built app

There is **no test framework and no linter**. `check` + `build` are the only gates. Node >= 22.12 (`engine-strict=true` in `.npmrc`).

## Architecture

- `src/lib/sida/` — the production design system: `components/` (Avatar, Button, Checkbox, Tooltip, Dialog, Drawer, Select, Pill, Toast…), `foundation/` (tokens, stores, format), `shell/`, `workflows/`, `config/`, `landing/`.
- `src/lib/lab/` — the **SIDA Component Lab** (route `/lab/components`), a registry-driven gallery of candidate components. `registry.ts` is the single source of truth: `families[]` (stage layout specs) + `candidates[]` (~48 entries). Candidate `id`s (e.g. `IN-01`) are stable — never regenerate them.
- `src/lib/mock/` — mock data (`payiqueMock.ts`, `cliniqxMock.ts`). Everything is mock; no backend/auth/AI.
- **Landing auth is an intentional stub** (`src/lib/sida/landing/AuthRedirectModal.svelte`): "Get started"/"Sign in" intercept clicks on `/?launch=<product>` anchors, show an informational modal, and `continueToAuth` just navigates to the shell. There is deliberately no redirect-out, session, or return-callback — real sign-in is a proprietary YOUreka OS/Auth integration owned by the senior engineering team outside this codebase. This is a front-end handoff scaffold, NOT an incomplete feature to finish; do not attempt to build auth without the integration details.
- Routes: `src/routes/` (shell), `src/routes/landing/[product]/...`, `src/routes/lab/components/`.
- **Component origin is explicit, never assumed.** Every `components/*.svelte` is either `origin: 'lab'` (derived from an approved Lab candidate) or `origin: 'organic'` (a pre-Lab primitive approved as-is, NOT Lab-derived). The docs registry (`docs/componentRegistry.ts`) records `origin` per component. There are currently **no approved organic primitives** — the former `Select`/`TextArea`/`SearchField` organic category was superseded by Lab-equivalent treatments (IN-01's kind family). Any new component must declare its origin before promotion.

## Design system rules (do not violate)

- **Styling is token-driven.** Use Tailwind utilities that map to SIDA tokens only — no arbitrary hex values, no off-ladder radii/spacing. Tokens live in `src/lib/sida/foundation/tokens.css` and bridge into Tailwind via `@theme inline` in `src/routes/layout.css`.
- Canonical color utilities: `bg-canvas/panel/elevated/inverse`, `text-ink/ink-secondary/ink-tertiary/on-contrast`, `bg-accent/accent-subtle`, `text-accent-text/accent-contrast`, `border-line-subtle/default/strong`, `success/warning/danger/information` + `-subtle`. Dark/light/product/tone re-maps via scope classes `theme-*`, `product-*`, `tone-*` on the root.
- Radius ladder is 4px / 8px / full (`--sida-radius-xs/sm/full`); spacing is a 4px grid (`--sida-space-*`). Interactive targets ≥ 44px (`--sida-touch-target`).
- Svelte 5 **runes mode is forced** via `svelte.config.js` `compilerOptions.runes` (function form; can be removed in Svelte 6). `svelte.config.js` owns all Kit configuration: `compilerOptions`, `kit.adapter`, and path aliases via `kit.alias` (`$assets`/`$mock`/`$lab`/`$docs`); `vite.config.ts` calls `sveltekit()` with no arguments. Use `$state`/`$derived`/`$bindable`/`$props`/`$effect` and snippets (`{@render}`, `{@const}`); do not use legacy Svelte 4 syntax.
- The Lab has its own settings store (`lab/foundation/labSettings.ts`), separate from production `sidaSettings` (`sida/foundation/stores.ts`). Lab never touches product state architecture.
- Icons come from `lucide-svelte`; unique ids via `crypto.randomUUID()`. `svelte/motion` (`tweened`) is available (part of the `svelte` package).
- **Icons are Lucide only.** Never use unicode/ASCII/emoji glyphs, CSS pseudo-content, or native UA markers (e.g. the `<details>` disclosure triangle) as icons — always import from `lucide-svelte`.
- **Progressive disclosure over dumping.** Lead with the essential content/action and hide advanced, raw, destructive or rarely-used options behind a disclosure, picker or secondary surface. Never fill a screen with every field, tag or explanation at once — coding agents must default to revealing detail on demand (and prefer a picker/one-click insert over asking non-technical authors to hand-write markup).
- **Max two action buttons per group.** Never stack more than two CTA/action buttons together, horizontally or vertically — route extras through the library `Menu` (3-dot overflow trigger, `src/lib/sida/components/Menu.svelte`, Lab `OVL-03`). `role=toolbar` icon rows and docs demo galleries are exempt. Destructive actions live behind the overflow menu or a separate danger zone, never beside the primary CTA.
- **Delete means confirm + disintegrate.** Every delete action opens a `ConfirmDialog` (typed `DELETE` word) and, where the deleted item animates out of a surviving list, plays `DisintegrationEffect` before removal.

## Gotchas

- **`check` flags runes read at module init** (`state_referenced_locally` warning): `tweened(value)` warns — initialize a tween with a literal and sync in an `$effect` (`tweened(35); $effect(() => display.set(value))`).
- **`$bindable()` props are typed `T | undefined`** — give defaults (`$bindable(50)`) or TS errors on arithmetic/`Math.round`.
- **Lab overlay candidates** render overlays with `absolute inset-0` inside their root — the root must have real height (set `height` on the family/candidate `stage` spec) or overlays collapse to the trigger's height. `CandidateCard` (the lab chrome) has `overflow-hidden`, so popovers must stay within the stage.
- Tailwind v4 container queries are in use: `@container` wrappers and `@min-sm:` / `@max-sm:` variants (not `sm:` viewport variants) inside the Lab.
- Hover is gated behind `@media (hover:hover)` via a custom `hover` variant; `.sida-tooltip` is hidden on touch. Don't rely on `:hover` alone for touch-critical UX.

## Existing instruction sources

- `README.md` — concept, spatial doctrine, hybrid law, mobile philosophy.
- `UX-SUMMARY.md` — decision/review record, a11y + responsive audit status, open designer-approval questions.
