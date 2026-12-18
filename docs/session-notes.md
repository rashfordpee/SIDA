# SIDA Session Notes

Captured responses to the last three requests:

1. Heading font of the transactional inner pages, package-install possibilities, and iron-fused principles.
2. Discrepancy register (docs site, overlays, new work, shared layout scroll bug).
3. Mobile hero redesign plan.

No code was changed for items 1 and 2; item 3 is a plan awaiting go-ahead.

---

## 1. "What controls the heading font of the transactional inner pages in the shell / what are all the possibilities when a dev installs the SIDA package / how much work to make content product-specific?"

### 1a. What controls the heading font of transactional inner pages

There is **no dedicated heading typeface**. Inner-page headings set size/weight only and **inherit the body font**. The chain is:

- `package.json:44` — dependency `@fontsource-variable/ibm-plex-sans` (the font files).
- `src/routes/+layout.svelte:3` — `import '@fontsource-variable/ibm-plex-sans'` (loads the webfont). **App-level, never published.**
- `src/lib/sida/foundation/tokens.css:295-312` — `body { font-family: 'IBM Plex Sans Variable', ui-sans-serif, system-ui, … }` (defines the inherited family).
- `src/routes/layout.css:12-22` — `@theme inline { --font-sans: 'IBM Plex Sans Variable', … }` (makes Tailwind's `font-sans` resolve to it).
- Headings themselves set only size/weight, no family: `ModuleView.svelte:26` (`text-lg font-bold`), `PageRenderer.svelte:16` (`text-lg font-bold`), `InfonetPage.svelte:144` / detail `:108`, `ProfilePage.svelte:44`, `CommandCentre.svelte:266` (`text-2xl font-bold`). `font-mono` appears only on command chips.

So changing the heading font means editing `tokens.css` body + `layout.css --font-sans` and loading the font in the host app. Note both files are **not exported by the package**, so a consumer gets no styling baseline at all.

### 1b. What an installer actually gets

`package.json` `exports` exposes **only `"."`** (no subpaths). The root surface (`src/lib/index.ts`):

- **Components** — all 52 `.svelte` files.
- **Shell surfaces** — `Shell`, `CommandCentre`, `Header`, `ProductNavigation`, `InfonetPage`, `ProfilePage`, `ModuleView`.
- **Workflows** — `MakePayment`, `BookAppointment`.
- **Landing** — `LandingShell/Hero/Nav/MobileNav`, `PublicFooter/Page/Workspace`, `TrustStrip`, `SupportFab`, `AuthRedirectModal`, `HeroCarousel/CopyRegion/Media`.
- **Foundation** — `formatNaira`, `middleTruncate`, `mergeClasses`, `toasts` (+ types), `sidaSettings`/`sidaMember`/`sidaScopes`/`reset*` (+ types).
- **Config** — `products`, `getProduct`, `summarizeInfoNet`, and types (`ProductId`, `ProductConfig`, `NavGroup`, `InfoNetItem`…).

**Deliberately internal (comment at `index.ts:4`), so unavailable to consumers:**

- `pages/*` — `PageRenderer`, `TransactionsPage`, `AppointmentsPage`, `PatientsPage`, `GovernancePage`.
- `config/pageRegistry` — `PAGE_IDS`, `pageRegistry`, `getPageDef`.
- `shell/appstate` — `appState`, `activeProduct`, `switchProduct`, `goToView`, `goToInfoNet`…
- `shell/intents` — `resolve`, `suggestions` (the command engine).
- `config/icons` — `iconFor`, `iconRegistry`.
- `landing/content` — `landingContent`, `getLandingContent`; and the `LandingContent` type.
- `foundation/tokens.css`, `foundation/fieldBase`.

**Packaging gaps:** `dist/sida/foundation/tokens.css` ships but is unreachable because `exports` lacks a `./tokens.css` entry; `src/routes/layout.css` and the fontsource import aren't in `dist` at all; there's no `files` field and no `svelte.config.js` `package` options. The published package is effectively unstyled out of the box.

### 1c. Possibilities per layer + product-specific work

| Layer | Attainable after install | Product-specific work |
|---|---|---|
| **Components** | Fully usable; tokens remap via `theme-*` / `product-*` / `tone-*` scope classes on a root element. | Near zero — but you must supply token CSS + IBM Plex yourself. |
| **Landing** | Shell renders a `LandingContent` object; hero images use semantic keys resolved by a host map. | Write one content object per product + your own key→URL resolver (`resolveHeroImages.ts` is demo-only). The **type isn't exported**, so you redeclare it. |
| **Transactional shell** | `Shell` accepts a free-form children snippet; `Header`/`ProductNavigation` read the built-in `products` config and `sidaSettings`. | **Not consumable-configurable.** `ProductId` is a closed union (`config/types.ts:3`) and `products` is a hard-coded const. Adding a product means forking `config/products/*`, `config/index.ts`, `config/icons.ts`, `shell/intents.ts` (`EXACT`/`MENUS`/`SLASHES`/`HASHES`), and `config/pageRegistry.ts`. No `registerProduct` API. |
| **Commands** | Only via built-in products; `resolve`/`suggestions` are unexported, so a consumer can't extend intents without forking. | Fork `shell/intents.ts`; command maps are per-`ProductId` and typed to the closed union. |
| **Inner pages** | `ModuleView` (empty/placeholder) and `ProfilePage` are usable. | `PageRenderer` + pages are internal → build your own page components and switch/router (the demo `src/routes/+page.svelte` is the reference wiring, and it imports unexported modules). |
| **Workflows** | `MakePayment` (`beneficiaries`) and `BookAppointment` (`facilities`, `clinicalServices`) — both need `onclose`. | Supply your own data arrays; no product-specific edits needed. |

**Bottom line:** components + workflows + landing are consumer-driven; the shell and command layer are a closed, four-product demo and currently require **forking the package** to add product-specific content. There is no injection/registration API.

### 1d. Iron-fused principles (from `AGENTS.md`, `README.md`, `docs/+page.svelte`)

1. **Token-driven only** — no arbitrary hex, no off-ladder radius/spacing; consume SIDA tokens.
2. **Svelte 5 runes forced** — `$state`/`$derived`/`$props`/`$effect` + snippets; no Svelte 4 syntax.
3. **Origin is explicit** — every component is `origin: 'lab'` or `'organic'`; nothing enters production without a declared origin; Lab candidate ids are stable.
4. **Lab is isolated** — `labSettings` never touches production `sidaSettings`.
5. **Icons** from `@lucide/svelte`; ids via `crypto.randomUUID()`.
6. **A11y/touch** — targets ≥44px; hover gated behind `@media (hover:hover)`; `prefers-reduced-motion` honored.
7. **Scope** — internal modules/demo pages/private state intentionally not exported.
8. **Auth is an intentional stub** — don't build it without the proprietary integration details.
9. **Gates** — `npm run check` (0/0) then `npm run build`; no test framework or linter.

---

## 2. Discrepancy register

Logged, no changes made. Grouped with what is already confirmable from the code, and what still needs a look.

### A. Docs site / Component Lab

1. **Menu live example opens below, should open above on hover** — placement default in `Menu.svelte` / demo. *Needs inspection.*
2. **Props table has no descriptions** — **Confirmed.** `scripts/extract-component-metadata.mjs:72` hard-codes `description: ''`, and `componentRegistry.ts:575-577` overwrites the hand-typed props with those generated ones. So devs get names/types/defaults but zero guidance. The hand-typed descriptions currently in `componentRegistry.ts` are being thrown away by the generated override.
3. **Pagination transition too abrupt** — docs props are only `total`, `perPage`, `page` (no animation/transition prop). *Needs inspection of `Pagination.svelte`.* Requested: full write-up of its controls.
4. **Nav item requires a number badge even when there's nothing to notify** — `config/types.ts:22` types `badge?: number` (optional), but `docs/componentRegistry.ts:334` declares it as string default `''`. Contradiction to resolve; verify render logic in `ProductNavigation.svelte`. *Needs inspection.*
5. **Table should have a 3-dot menu for row options** — enhancement request; `Table.svelte` currently supports selection/expansion/custom cells, no per-row overflow menu.
6. **LOAD-06 (Determinate progress) in Lab but not in docs** — **Likely confirmed.** Docs only auto-discovers `src/lib/sida/components/*.svelte` (`componentRegistry.ts:551`). A Lab candidate that was never promoted has no production component, so it cannot appear in docs. *Needs Lab registry check.*
7. **Still getting the regular 404, not the special component** — **Confirmed cause likely:** there is no `src/routes/+error.svelte` anywhere in the route tree, and `NotFound.svelte` is only used manually. SvelteKit's default error page renders. *Verify no error boundary.*
8. **Progress on docs shows a "circle thing" at the start** — *Needs inspection* of `Progress.svelte`; unknown markup/leading element.
9. **Font-size accessibility feature doesn't respond** — **Strong suspected cause.** `.font-size-*` classes (`tokens.css:343-345`) set `font-size` on a wrapper `div` (via `sidaScopes`), but Tailwind text utilities are `rem`-based and `rem` is relative to the **root `<html>`**, not the wrapper. So any `text-*` utility won't scale — only elements relying on inherited size. Needs to be applied to `html`/`:root`, or switched to `em`-relative scaling.

### B. Overlays / behavior

10. **Dialog/Drawer: background must not scroll when open** — *Needs inspection* for body scroll-lock (e.g. `overflow: hidden` on `body` / scrollbar compensation in `Dialog.svelte` and `Drawer.svelte`).
11. **Lab image position/zoom-before-upload feature missing** — partially exists: `Card.svelte:100` already uses `imageZoom` + `imageFocusX/Y`. Need to identify which Lab candidate had the interactive editor and whether it was promoted. *Needs Lab registry check.*

### C. New work requested

12. **Normal carousel component** — new production component (not just the landing `HeroCarousel`).
13. **Alt text on an image component** — note: there is currently **no dedicated `Image` production component**; alt handling lives inside `Card` / landing `HeroImage`. Clarify whether they mean a new `Image` component or adding alt to `Card`.
14. **High-contrast mode in the Preferences tab** — new theme/tone variant; `tokens.css` has light/dark + `tone-expressive` only. Needs a `.theme-high-contrast` token scope and a `sidaSettings` control.

### D. Shared layout scroll bug (root fix, not per-page)

15. **MakePayment Review step (Step 4) clipped at 75% browser zoom** — Continue/Back row unreachable, no scroll fallback; fine at ≤67% because content fits. This is a **fixed-height container without `overflow-y-auto`**, not a content problem.
    - **Scope:** shared Shell mainframe/content region (`Shell.svelte:54` desktop `<main>` and `:104` mobile `<main>` are `overflow-hidden`), plus the workflow/page scroll wrappers (`PageRenderer` and `ModuleView` have their own `overflow-y-auto`; the workflows likely rely on the shell).
    - **Required:** root fix so the shared container has bounded height **and** `overflow-y-auto`, with bottom padding below the last element at any zoom.
    - **Verify:** reproduce at 75% on MakePayment Review before fix; after fix confirm (a) button reachable by scroll, (b) padding below, (c) BookAppointment Review + other tall pages still fine, (d) short pages visually unchanged. Check globally, including whether an earlier BookAppointment-only fix landed or was never applied.

---

## 3. Mobile hero redesign plan

Locked decisions: full-bleed overlay applies **below `lg` (phone + tablet)**; **single-image/video hero only** for now (clinqx) — the carousel path and all desktop layouts stay exactly as-is; mobile height is a `min-h ~70svh` floor; a shared internal `HeroStage.svelte` owns the composition.

### New file

**`src/lib/sida/landing/HeroStage.svelte`** (internal, **not** added to `index.ts`) — the single owner of the responsive composition, built reusable for the future carousel rework.

- Props: `media: Snippet`, `copy: Snippet`, optional `class`.
- Base (`< lg`, phone + tablet):
  - `section#top` full width, **no horizontal padding, no top padding** → media flush under the sticky nav (`LandingNav.svelte:22`, `h-16`).
  - Column wrapper `relative flex min-h-[560px] min-h-[70svh] w-full flex-col justify-end`.
  - Media layer `absolute inset-0` rendering `{@render media()}` (fills the section).
  - Fade: `pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-b from-transparent to-canvas` → upper/middle clear, bottom opaque `canvas`, no rectangular edge.
  - Copy `relative z-10 w-full px-gutter pb-10 pt-24` so it overlaps the lower image.
- `lg:` (desktop unchanged): `lg:min-h-0 lg:mx-auto lg:max-w-[76rem] lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-12 lg:px-8 lg:pt-16 lg:pb-9`; media becomes `lg:static`, copy `lg:static`, fade `lg:hidden`. This reproduces today's layout.

### Edits

1. **`LandingHero.svelte`**
   - Keep the carousel branch's existing padded container **verbatim** (carousel untouched).
   - Non-carousel branch: render `<HeroStage>` with `media` = `<HeroMedia media={content.hero.media} />` and `copy` = `<HeroCopyRegion … />`. `mobileMediaPosition` no longer affects this path.
2. **`HeroMedia.svelte`**
   - Root frame: `relative h-full w-full overflow-hidden bg-panel` on mobile; move `rounded/border` to `lg:rounded-[var(--sida-radius-sm)] lg:border lg:border-line-subtle`.
   - Add `lg:h-auto` so the content `{aspect}` (`aspect-[4/3] md:aspect-[16/10]`) only takes effect at desktop; on mobile the definite `h-full w-full` makes it fill.
   - Apply the same to the video and broken-image/skeleton branches; keep `object-cover`, `style:object-position`, and `alt`.
3. **`HeroCopyRegion.svelte`** — unchanged (typography preserved).
4. **`HeroCarousel.svelte`** — untouched.
5. **Content/types** — no data changes; `mobileMediaPosition` still used by the carousel.

### Compliance

- Tokens/utilities only (`from-transparent to-canvas`, `px-gutter`); no arbitrary hex, no off-ladder radius/spacing. No new motion, `alt` preserved, contrast handled by the near-opaque canvas fade.
- `LandingHero`, `HeroMedia` stay exported with unchanged prop surfaces; `HeroStage` stays internal.

### Verification

- `npm run check` → 0 errors / 0 warnings; then `npm run build`.
- Manual at 320 / 360 / 375 / 412 / 768: image flush left/right and under nav, copy over the lower image, gradual dissolve, no visible bottom edge, reasonable padding below text; clinqx broken-image fallback and reduced-motion.
- Manual `lg+`: clinqx desktop identical to today; payique/1school/unical carousel identical at all widths (regression check).

Two tunables to confirm visually during implementation: fade start (start at lower **65%**, adjust if text reaches above it) and the `70svh` floor (with a `560px` fallback for browsers without `svh`).

---

## InfoNET CMS — production action catalog (documented, not built)

"How a component click is configured / where it leads" is deliberately a **developer concern**, not free text by authors. Today the allowlist is minimal:

- `ACTION_IDS = { 'make-payment': 'Make a payment' }` in `parseInfoNetBody.ts` — the only action an `<ActionButton>` may fire. Clicking resolves the id → command string → the app's real path (`intents.resolve()` → `appState.workflow`). Unknown ids render as plain text.
- `<Callout>` has no action (tone only).
- `<Link href>` stores a URL; the parser validates the scheme (`https: | mailto: | / | #`), so `javascript:`/`data:` are dropped.

The production model is a reviewed **action catalog**:

1. **Developer defines a catalog** (code/config, reviewed): `{ id, label, description, icon?, handler }`, where `handler` is an internal intent/workflow/route or an external URL — the single place "where it leads" lives.
2. **Author picks from the catalog** in the editor (labeled picker); content stores only the `id`.
3. **Renderer resolves id → handler** at click time via the existing command path; unknown ids degrade to text. This gives predictable behaviour, safety, i18n labels, analytics hooks, and permission checks in one place.
4. **Links** use a validated URL/route field (scheme allowlist; optional internal-route picker / domain allowlist).
5. **Governance:** catalog changes are versioned/reviewed; content stays portable because it references ids, not logic.


---

## P0 — Built-in products removed from the published package (implemented)

The four reference products (PayIQue, ClinIQx, UNICAL IDID, 1School) no
longer ship in `dist/` — verified by `find dist`, `npm pack --dry-run`,
and slug/hex greps returning zero hits (same method as the earlier
lab/mock/docs fix). What moved where:

- `src/lib/sida/config/products/*` → `demo/products/` (registered via
  `demo/registry.ts` with `defineProduct` + `registerProduct`).
- `src/lib/sida/landing/content/{payique,cliniqx,unical,1school}.ts` →
  `demo/landing-content/` (registered via new `registerLandingContent`).
- `src/lib/sida/pages/{Transactions,Appointments,Patients,Governance}Page`
  → `demo/pages/` (registered via new `registerPage`; `PAGE_IDS` moved to
  `demo/registry.ts`; `intents.ts` uses string literals).
- Accent values → `demo/product-accents.css`; `tokens.css` keeps the
  zero-built-in pattern template only.

Lib registries (`products`, `landingContent`, `pageRegistry`) start empty;
`getProduct` throws on unknown ids; `Shell` throws on an empty registry.
`MakePayment`/`BookAppointment` stay as labelled Reference Workflows.
`$demo` alias added to `svelte.config.js` (dev-only, like `$mock`/`$lab`).
Note: §1b–1c above predate this change (they describe the closed,
four-product package); the `building-with-ai`/`shells`/`principles` docs
pages are the current contract.

P0 residual note: the `:root` default accent values in `tokens.css` share
PayIQue's green hexes by history, but they are the package's neutral
default accent for unscoped surfaces (attribution comment removed) — not
shipped product data. The per-product `.product-*` scope blocks (8) are
gone from the package; only the pattern template remains. Doc-comment
examples naming products (`TrustStrip`, `HeroImage.src`) were generalized.
The closed `ProductId` union literal and `DEFAULTS.product` /
`PRODUCT_CLASSES` references remain until the identity + class-management
fixes land (next tasks).

## Items 1+4+8 — open identity, intent registries, external switcher (implemented)

- `ProductId` is now `string`; `products`/intent/infonet records are
  `Record<string, …>`. `getProduct` (and therefore `activeProduct`) throws
  on unregistered ids; `defineProduct` needs no cast; `?launch=` is
  registry-driven (unknown slugs ignored, external products never
  state-switched).
- `intents.ts` registries start empty: `registerIntents(productId, …)` per
  product, `registerGlobalCommands(map)` globally; fallbacks `?? 'home'` /
  `?? []`. Demo seeds the verbatim payique/cliniqx packs (plus empty
  unical/1school packs) in `demo/registry.ts`.
- `ProductConfig.externalUrl?` (absolute https, validated). Switcher rows:
  internal → `switchProduct` button, external → hyperlink. Visibility
  derives from the registered internal count (hide at ≤1) with a
  `<Shell switcher>` / Header `mode` override — no usesTransactionalShell
  boolean. `productsVersion` store re-renders the switcher on registration.
- `infonetStore.load()` unions persisted + registered keys so late
  registrations survive reloads.
- Public API now also exports `registerIntents`/`registerGlobalCommands` +
  intent types (state-function exports arrive with item 3).
- Docs in same task: `building-with-ai` (intents + deployment-model
  sections), `shells` (switcher behaviour + prop).

## Items 2+6 — collision-proof scopes + theme-flip fix committed (implemented)

- `product-` renamed to `sida-product-*` (reserved, collision-proof) across
  the subscriber, seeder, switcher, admin scope, tokens template, demo
  accents/landing values, styles comment, and docs.
- Hardcoded `PRODUCT_CLASSES` replaced by a dynamic prefix sweep in the
  `sidaSettings` subscriber (THEME_/FONT_SIZE_ lists stay — closed sets).
- Commits the prior uncommitted theme fix verbatim (app.html seeder +
  `sida-preload`, `<html>` as single scope owner, bare `+layout` wrapper):
  root cause was SSR/hydration flash, not the class leak.
- Regression guard `scripts/guard-scope-ownership.mjs` wired into
  `npm run check`: bans theme/product/font-size scopes in `sidaScopes`
  and the root wrapper, requires the seeder, bans stale `.product-`
  selectors in shipped + demo CSS.
- Docs in same task: `building-with-ai` accent section (template prefix +
  sweep note).

## Item 3 — shell state exported as singletons (implemented)

Root re-exports from `src/lib/index.ts` (no new subpaths): `appState`,
`activeProduct`, `activeProductId`, `openWorkflow`/`closeWorkflow`,
`goToView`, `switchProduct`, InfoNET nav (`goToInfoNet`,
`goToInfoNetDetail`, `backFromInfoNetDetail`, `backFromInfoNet`,
`markInfoNetRead`, `isInfoNetItemRead`, `isNavBadgeVisible`) + types, and
`resolve`/`suggestions`/`sectionToken` from intents. Also exported:
`products` + `productsVersion` (reactive listing). Singleton rationale
recorded: one product per deployment. Still internal: chat stores,
InfoNET entry store, and Shell-mounted chrome (InfoNETPanel,
InfoNetEdgeTab, ChatTitleBar, ProductSwitcher).
Docs in same task: `shells` (export-surface rewrite), `building-with-ai`
(full InfonetPage wiring with `$appState.view` as single source of truth).

## Item 5 + 404 + route-shape 5c/5d/5e (implemented)

- 5a: `resolveContentImages(content, imageUrls = IMAGE_URLS)` — host map
  injection with `?? src` passthrough documented as the raw-URL escape hatch.
- 5b: 404-everywhere — unknown landing slugs and sub-pages
  (`landing/[product]/+layout.ts`, `[page]/+page.ts`) throw branded 404s;
  silent 307s removed.
- 5c: admin `[product]` → `[[product]]` optional param in one tree: explicit
  slug validates registered (404 unknown); bare `/admin` resolves the
  deployment's single internal product (500 on zero/ambiguous — deployment
  misconfiguration). Demo keeps multi-product use via explicit slugs +
  header switcher; `/admin` index redirects to the first registered
  internal product (registry-driven, hardcoded payique fallback removed).
- 5d: real-deployment route shape is docs-only (routes never ship):
  landing at `/` with top-level sub-paths, shell at `/app`, content
  `base: ''`, CTAs to `/app`, `?launch=` retired to demo-only.
  `/app` confirmed free of auth-integration constraints (stub specifies no
  return path; FAQ promises product-level return only) — recorded as SIDA
  convention with an override clause for the future real integration.
- 5e audit: only two `/[thing]/[product]/…` instances exist
  (`admin/[product]`, `landing/[product]`); `docs/components/[slug]` is a
  component slug, unrelated. No third instance.
- `product-spec-template.md` updated (`/app` CTAs, root-relative links).
- Docs in same task: `building-with-ai` (landing + route-shape section),
  `shells` (NotFound/PageError surfaces), spec template.

## Item 7 — InfoNET storage versioning (implemented)

- `INFONET_STORAGE_VERSION` constant composes the persistence key
  (`sida:infonet-v<N>`): bumping reseeds by orphaning the previous key, so
  stale rows can never resurrect deleted items. Bump procedure + edit-wipe
  warning documented at the declaration. (Symptom-specific last mile still
  conditional on identifying the exact reappeared item — no removal commit
  exists, so mechanisms, not history, were fixed.)
- `dist/` + `*.tgz` added to `.gitignore`: stale build output can no longer
  sit in the tree and be mistaken for source.
- Docs: session-notes only; no public-page impact.

## Follow-up: neutral default product (P0 backlog completion)

`DEFAULTS.product` is now `''` (was the `'payique'` literal): the
subscriber and the app.html seeder add no product scope pre-registration
(neutral `:root` accent), and `demo/registry.ts` activates the demo's own
default after registering. Documented in `building-with-ai`.

## Triage group 8 migration note (BREAKING)

- `StepIndicator current` is 1-based (was 0-based): pass `step + 1`.
  Visuals changed dots → `Step N: label` + progressbar.
- `config/icons.ts` key `send-horizonal` (typo) renamed to
  `send-horizontal`; `Home` → `House`, `Fingerprint` →
  `FingerprintPattern` component swaps. Update icon name strings.

## Section 4A — CMS packaging, Option A mountable (implemented)

- Data layer exported from package root: infonetStore fns/types,
  InfoNetBody, parseInfoNetBody + ACTION_IDS (plus ImageEditor, which the
  editor needs and was missing).
- EditorForm moved routes → src/lib/sida/infonet/InfoNetEditor.svelte,
  converted props-driven (onSave/onDelete/onCancel/onViewInInfoNet replace
  all goto/switchProduct calls); list body extracted as
  InfoNetAdminList (onBack/onCreate/onEdit). Demo routes repointed as thin
  shells with goto wiring; demo keeps explicit slugs + switcher.
- Origin verdict: organic for both, with this record as approval — neither
  surface went through the Component Lab (no candidate covers CMS
  authoring), so 'lab' would be false.
- Docs in same commit: building-with-ai Mount-the-CMS section +
  held-row rewrite (editor now package content; sign-in/storage ownership
  kept), spec-template boundary note, componentRegistry entries.
- Broken-export heal (record): 886838f exported InfoNetBody and
  parseInfoNetBody/ACTION_IDS from files absent from its own tree, so HEAD
  was not clean-checkout-buildable from 886838f until the infonet closure
  commit landed the four source files (InfoNetBody + parseInfoNetBody +
  internal ActionButton/Callout). Gates stayed green throughout because
  they run on the worktree, never on the commit — green gates alone are
  not proof; the index-vs-ls-files cross-check is.
- Motion engine scope (record): src/lib/sida/components/motion/engine.ts
  (committed in deaf636, "+ motion engine") is out of scope of the origin
  law — engines are not components and do not get an origin verdict.
- Accent name map lives in src/routes/docs/building-with-ai/SpecBuilder.svelte
  and mirrors demo/product-accents.css — update both when an accent changes.
- Spec Part A/B flip (chronological order): Landing is now Part A (A1–A6),
  Registration is now Part B (B1–B5; Custom views removed entirely). Landing-only emits "Sections: A only";
  "Part B only" is invalid. Historical entries above still use the old
  numbering — read them with the flip in mind.
- Post-publish audit: CandidateCard's overflow-hidden masks document-leak-class
  bugs in Lab — CHK-01's identical sr-only pattern went unseen because the
  stage clips it. Audit Lab candidates for behaviors that only look right
  inside the stage. PRIORITY: post-publish.
- Invisible-layout-footprint pattern (tooltip overflow, floating-label patch,
  sr-only radio inputs, gradient block-read): hidden layout contributions
  surface as bugs elsewhere — when building components, ask "does this have
  a hidden layout footprint?"
- When adding an $effect that tracks previous state, always guard the write —
  if the value hasn't changed, don't assign. Unguarded writes to tracked
  state fire the effect on every run. The accent effect at SpecBuilder:162
  shows the safe pattern (early return).
- Backlog: combobox shares Select's old downward-only dropdown pattern —
  port the flip there too. Post-publish.
- Supporting-content audit (Principle 13 restatement: below a major heading,
  no subheadings — bullets): shells Regions + Shell pieces converted.
  Remaining h3 users reviewed, left as-is: building-with-ai Part A/B
  (deliberate contrast pair), docs installation steps 1-3 (rich step bodies
  with code blocks), docs principles grid (cards), catalog when-to/avoid
  (lists under contrast cards), SpecBuilder step heads (form sections, not
  prose). Revisit if the rule tightens to cover contrast pairs.
