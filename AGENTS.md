# AGENTS.md

YOUreka SIDA — a mobile-first coded UX design system, shipped as a versioned package: one shared shell, one product per deployment (PayIQue, ClinIQx reference products) plus a **Component Lab** that audits candidate components.

## Commands

- `npm run dev` — dev server
- `npm run check` — the verification gate: `svelte-check` (types + a11y) plus the repo guards (`scripts/guard-*.mjs`: scope ownership, positioned ancestors, theme-init sync). Must end **0 errors / 0 warnings**.
- `npm run build` — production build (run after `check` to confirm the bundler is clean)
- `npm run preview` — serve the built app

There is **no test framework and no linter**. `check` + `build` are the only gates. Node >= 22.12 (`engine-strict=true` in `.npmrc`).

## Architecture

- `src/lib/sida/` — the production design system: `components/` (Avatar, Button, Checkbox, Tooltip, Dialog, Drawer, Select, Pill, Toast…), `foundation/` (tokens, stores, format), `shell/`, `workflows/`, `config/`, `landing/`.
- `lab/` — the **SIDA Component Lab** (route `/lab/components`), a registry-driven gallery of candidate components. `lab/registry.ts` is the single source of truth: `families[]` (stage layout specs) + `candidates[]`. Candidate `id`s (e.g. `IN-01`, `OVL-03`, `DATA-01`) are stable — never regenerate them.
- `mock/` — mock data (`payiqueMock.ts`, `cliniqxMock.ts`). Everything is mock; no backend/auth/AI.
- `demo/` — this repo's reference products, never shipped. `demo/registry.ts` registers them through the public API exactly as a consumer would; it is the worked example and the scaffold proof.
- **Landing auth is an intentional stub** (`src/lib/sida/landing/AuthRedirectModal.svelte`): "Get started"/"Sign in" intercept clicks on `/?launch=<product>` anchors, show an informational modal, and `continueToAuth` just navigates to the shell. There is deliberately no redirect-out, session, or return-callback — real sign-in is a proprietary YOUreka OS/Auth integration owned by the senior engineering team outside this codebase. This is a front-end handoff scaffold, NOT an incomplete feature to finish; do not attempt to build auth without the integration details.
- Routes: shell `/`, landing `/landing/[product]/...` (demo multi-product hosting; real deployments are one product per deployment — each product registers into the Shell and lives at its own URL, the switcher links between them), admin `/admin/[[product]]` (flat single-resolve in real deployments), docs `/docs/*`, lab `/lab/components`, branded error boundary (`+error.svelte`, `NotFound`/`PageError`). Unknown slugs throw branded 404s — never silent redirects.
- **Component origin is explicit, never assumed.** Every `components/*.svelte` is either `origin: 'lab'` (derived from an approved Lab candidate) or `origin: 'organic'` (a primitive approved as-is, NOT Lab-derived). The docs registry (`docs/componentRegistry.ts`) records `origin` per component, and the record must be complete — no component ships without one. Any new component must declare its origin before promotion. The origin law covers components. Engines (e.g. `src/lib/sida/components/motion/engine.ts`) are committed with a stated scope but no origin verdict — they are not Lab candidates.

## Design system rules (do not violate)

- **Styling is token-driven.** Use Tailwind utilities that map to SIDA tokens only — no arbitrary hex values, no off-ladder radii/spacing. Tokens live in `src/lib/sida/foundation/tokens.css` and bridge into Tailwind via `@theme inline` in `src/routes/layout.css`.
- Canonical color utilities: `bg-canvas/panel/elevated/inverse`, `text-ink/ink-secondary/ink-tertiary/on-contrast`, `bg-accent/accent-subtle`, `text-accent-text/accent-contrast`, `border-line-subtle/default/strong`, `success/warning/danger/information` + `-subtle`. Theme/product/font-size re-maps via scope classes `theme-*`, `sida-product-*` (reserved, collision-proof), `font-size-*` on the root (`<html>` owns all scopes — never wrapper divs).
- Radius ladder is 4px / 8px / full (`--sida-radius-xs/sm/full`); spacing is a 4px grid (`--sida-space-*`). Interactive targets ≥ 44px (`--sida-touch-target`).
- Svelte 5 **runes mode is forced** via `svelte.config.js` `compilerOptions.runes` (function form; can be removed in Svelte 6). `svelte.config.js` owns all Kit configuration: `compilerOptions`, `kit.adapter`, and path aliases via `kit.alias` (`$assets`/`$mock`/`$lab`/`$docs`/`$demo`); `vite.config.ts` calls `sveltekit()` with no arguments. Use `$state`/`$derived`/`$bindable`/`$props`/`$effect` and snippets (`{@render}`, `{@const}`); do not use legacy Svelte 4 syntax.
- The Lab has its own settings store (`lab/foundation/labSettings.ts`), separate from production `sidaSettings` (`sida/foundation/stores.ts`). Lab never touches product state architecture.
- Icons come from `@lucide/svelte`; unique ids via `crypto.randomUUID()`. `svelte/motion` (`tweened`) is available (part of the `svelte` package).
- **Icons are Lucide only.** Never use unicode/ASCII/emoji glyphs, CSS pseudo-content, or native UA markers (e.g. the `<details>` disclosure triangle) as icons — always import from `@lucide/svelte`.
- **Progressive disclosure over dumping.** Lead with the essential content/action and hide advanced, raw, destructive or rarely-used options behind a disclosure, picker or secondary surface. Never fill a screen with every field, tag or explanation at once — coding agents must default to revealing detail on demand (and prefer a picker/one-click insert over asking non-technical authors to hand-write markup).
- **Max two action buttons per group.** Never stack more than two CTA/action buttons together, horizontally or vertically — route extras through the library `Menu` (3-dot overflow trigger, `src/lib/sida/components/Menu.svelte`, Lab `OVL-03`). `role=toolbar` icon rows and docs demo galleries are exempt. Destructive actions live behind the overflow menu or a separate danger zone, never beside the primary CTA.
- **Delete means confirm + disintegrate.** Every delete action opens a `ConfirmDialog` (typed `DELETE` word) and, where the deleted item animates out of a surviving list, plays `DisintegrationEffect` before removal.
- **Icon + text pairs align by vertical center, not baseline.** Parents use `display:flex; align-items:center` — never `vertical-align` or manual offsets. Applies to pills, buttons, nav items, list rows, stat rows. Except next to paragraphs: icon + single line centers; icon + multi-line paragraph top-aligns with the first line (error messages, toasts, callouts). Checkbox and labeled controls align with their label's first line; in a card header, checkbox, label text, and title share one vertical center.
- **Structure serves content.** One heading per idea. Prefer bullets, steps, and cards over another heading level. No subheading for content shorter than a paragraph. Never chain heading → subheading → one-sentence. If a section needs several subheadings, split the section or use a list. List entry format: bullets carry their explanation inline. A bullet is '**Label** — explanation' on one line, not a bold label with a paragraph beneath. Use the bullet form when each entry is one or two sentences. Use bold lead-in + paragraph beneath ONLY when the entry has multiple paragraphs of content (a reference page entry, a full section). Free-choice between the two produces inconsistent docs — pick by entry size. Scope: every prose surface a human reads — docs, component descriptions, empty states, error messages, help text, marketing copy, CMS content, spec template prose, in SIDA and in any product built on it. Do not reproduce model-specific dialects; state the fact, then stop.
- **Related content lives in a container (card, panel, padded section).** Free-hanging text with no grouping is a structure failure. Containers use the spacing ladder and radius ladder — no invented values. When items feel too close, add space (4 → 8 → 12, the next step) rather than accepting crowding. Whitespace is part of the design. Scope: SIDA's surfaces AND any product built on SIDA.
- **Conversation understands intent, structured workflows complete work.** The Command Centre composer is the front door; understood intents open structured workflows with steps, validation, and confirm-on-leave.
- **Where non-developers write content, allowlist permitted tags and components; everything else is denied by default.** Never escape-and-render.
- **Navigation targets, page references, and icons resolve through registries (`registerPage`, `pageRegistry`, `iconRegistry`).** Dangling references throw at startup — never render an empty page silently.
- **The switcher model: one product per deployment.** External products link to their own domain; internal mode is demo-only for multi-product hosting. Do not describe the switcher as swapping products under one shell — that is the old model. Products register into a shared shell; they do not swap underneath it.
- The Design Principles page (`src/routes/docs/principles/+page.svelte`) is the full principles list. The rules in this section are the same principles in agent-law form. When a principle is added or changed, update both in the same commit.

## Gotchas

- **`check` flags runes read at module init** (`state_referenced_locally` warning): `tweened(value)` warns — initialize a tween with a literal and sync in an `$effect` (`tweened(35); $effect(() => display.set(value))`).
- **`$bindable()` props are typed `T | undefined`** — give defaults (`$bindable(50)`) or TS errors on arithmetic/`Math.round`.
- **Lab overlay candidates** render overlays with `absolute inset-0` inside their root — the root must have real height (set `height` on the family/candidate `stage` spec) or overlays collapse to the trigger's height. `CandidateCard` (the lab chrome) has `overflow-hidden`, so popovers must stay within the stage.
- Tailwind v4 container queries are in use: `@container` wrappers and `@min-sm:` / `@max-sm:` variants (not `sm:` viewport variants) inside the Lab.
- Hover is gated behind `@media (hover:hover)` via a custom `hover` variant; `.sida-tooltip` is hidden on touch. Don't rely on `:hover` alone for touch-critical UX.

## Docs voice (public site: src/routes/docs/*, README.md, product-spec-template.md)

- Write for a reader who arrived today, in the present tense. No sentence whose purpose is to narrate change over time.
- State what exists and what to do. Name the supported path; never enumerate what is not exported, was not built, or will not be provided.
- Every negative must prevent a wrong assumption (auth stub, mock-only, throw-on-misuse, demo-only) or be deleted.
- One idea per sentence; no comfort openers.
- Provisional status gets exactly one sentence per page, never a box. Demos carry `(demo)` markers and zero prose.
- The demo is on the release path — it must be redeployed whenever public behavior changes, or the docs become wrong on purpose.

## Output integrity

- Any URL, path, or route appearing in agent output that does not appear in repo source is fabricated. Flag it. Do not reproduce it.

## Existing instruction sources

- `README.md` — concept, spatial doctrine, hybrid law, mobile philosophy.
- `UX-SUMMARY.md` — decision/review record, a11y + responsive audit status, open designer-approval questions.
