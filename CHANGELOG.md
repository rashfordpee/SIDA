# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `AppShell`, `AppHeader`, `SideNav`, and `PageHeader` props-driven shell components exported from the kit entry.
- `defineProduct` simplified identity overload and `applyProductTheme` helper; the legacy product registry API remains available.
- `AppShell` right pane (`aside`), `navFooter`, built-in nav/aside collapse toggles with localStorage persistence, skip link, and `profileSlot` (default `navFooter`) with auto profile row.
- `AppShell` mobile aside Drawer with `asideTitle`, plus context `asideDrawerOpen`, `openAsideDrawer()`, and `closeAsideDrawer()`, separate from desktop `asideOpen`.
- `AppHeader` `asideIcon` prop (default `Bell`) for the closed aside toggle; desktop swaps to `PanelRight` when open, while mobile keeps `asideIcon`.
- `Tooltip` `enterDelayMs` prop (default 100ms) delays hover opening; focus and touch remain immediate.

### Changed

- Nav-rail collapse toggle moved from AppHeader to the AppShell desktop sidebar footer (mirrors the old shell pattern); AppHeader no longer renders a nav-collapse toggle.

### Fixed

- `Tooltip` uses max-content width so clamped bubbles no longer wrap; clamping shifts position instead.
- `Tooltip` auto-wires `aria-describedby` to the trigger, preserving consumer values, and tracks open state with `aria-expanded`.
- `Tooltip` Escape handling is capture-phase with IME composition guard and stops propagation to parent dialogs.
- `Tooltip` caret shifts to keep pointing at the trigger when the bubble is clamped.
- `Tooltip` side placement flips left/right when room is available, falling back below/above when neither side fits.
- `Tooltip` portals to `document.body` with fixed viewport positioning so overflow ancestors cannot clip it.
- `SideNav` collapsed-rail items show label tooltips automatically, with optional `SideNavItem.tooltip` override.
- `Tooltip` placement now flips/clamps to the viewport (uses `menuPlacement`).
- `Tooltip` stays open when the pointer moves onto it (WCAG 1.4.13 hoverable/persistent/dismissible).

## [0.8.0] - 2027-01-01

### Added

- SSR test suite (72 tests) covering landing and catalog components on the server.
- Landing/kit props tables on Shells and "What you might miss" capability cards.
- `MediaCopy` and `LandingHero` `mobileLayout` prop: `'stacked'` default, `'full-bleed'` opt-in.
- `HeroSlideMedia` union and `HeroIframe`: carousel slides accept image, video, and iframe media.
- `LandingContent.logo` and logo rendering in `LandingNav` and `LandingMobileNav` with monogram fallback.
- Live demo links and demo route registration fallback.
- `Carousel` pause/play control (accessibility — WCAG 2.2.2).
- `Carousel` hold-to-pause on touch and pen pointers.
- `Carousel` clickable indicators — progress bars are buttons (`aria-label="Go to slide X of Y"`) with a tap-friendly hit area and keyboard activation.
- `Drawer` optional `footer` snippet — pinned below the scrolling body.

### Changed

- `LandingHero` image hero mobile default is now stacked (was full-bleed); pass `mobileLayout="full-bleed"` for the previous behavior.
- `MediaCopy` media-left grid column swap also affects `LandingFeatureSplit`.
- `PublicWorkspace` top padding and `PublicPage` section heading size are consumer-visible style changes.
- 1School demo now uses a carousel hero with a YouTube slide; UNICAL IDID shows the media-left hero flip.
- `Carousel` autoplay is gated only by `prefers-reduced-motion` (mobile autoplay restored); the pause/play control shows wherever autoplay runs.
- Active/pressed states applied consistently across catalog interactive components: `IconButton` (all variants), `Accordion`, `BackNavigation`, `Breadcrumb`, `Card`, `Carousel` indicators, `Chip`, `CommandComposer`, `ConfirmDialog`, `ContextControl`, `Dialog`, `Drawer`, `EmptyState`, `EntityRow`, `FloatingInput` hint buttons, `Hyperlink`, `InfoNETCard`, `InlineError`, `KeyValue`, `List`, `Marquee`, `Menu`, `NavItem`, `NotFound`, `PageError`, `Pagination`, `ReviewSummary`, `SearchField` clear, `SegmentedControl`, `Select`, `Table`, `Tabs`, `TextArea` hint buttons, and `Toast` actions/close.
- `Chip` selected state is borderless; unselected chips keep their border.
- `Card` horizontal variant image uses `object-contain` (fits the container); vertical variant unchanged.

### Fixed

- `LandingFeatureSplit` SSR recursion fixed by aliasing the `media` prop inside the internal snippet.
- Landing grid columns when `mediaPosition="left"` (HeroCarousel and MediaCopy).
- `PublicWorkspace` top padding reduced.
- `PublicPage` section heading size reduced.
- ClinIQx feature-split bullets removed.
- `Carousel` no longer advances while the active slide is a video or iframe.
- `Carousel` tap toggles autoplay instead of restarting the timer, and manual pause persists.
- `Carousel` drag/swipe and keyboard navigation reset the timer; hold release does not override a manual pause.
- `TextArea` placeholder and floating label no longer render at the same time; the placeholder appears once the label floats.
- `Slider` inside `ImageEditor` (and other dialogs/drawers) tracks touch drags instead of freezing after touchstart.
- `Menu` stays inside viewport edges on mobile, narrows on very narrow screens, and reacts to visual viewport changes.
- `Dialog` close button optically aligns with content padding on desktop and mobile.
- `ConfirmDialog` footer buttons match SIDA Button text alignment and layout.
- `Card` horizontal variant now works standalone (the container context was missing).

## [0.7.0] - 2026-12-31

### Added

- `MediaCopy` landing primitive with `mediaPosition` (default `'right'`), optional `id`, and arbitrary `media`/`copy` snippets.
- `LandingFeatureSplit` — defined inverted composition of `MediaCopy`, defaulting to media on the left.
- `LandingHero`: `mediaPosition` (default `'right'`) and optional `id` props.
- `TrustStrip`: optional `id` anchor on the root section.
- `HeroMedia`: optional `children` snippet for arbitrary media such as `<video>` or a YouTube `<iframe>` (additive).
- Docs: Landing deep linking & SEO recipe covering routes, anchors, route metadata, sitemap, robots.txt, and media slots.

### Changed

- TrustStrip metric value and sub-copy legibility strengthened with token-based type classes.
- PublicFooter: dividers between links and hover underline on links.
- LandingShell: short pages push the footer to the viewport bottom with a flex column and `min-height: 100vh` wrapper; footer stays in normal document flow.
- Landing nav active container radius set to 4px (bespoke `LandingNav`/`LandingMobileNav` styling; `NavItem` unchanged).

### Fixed

- Inner landing and demo pages now include `BackNavigation`.

## [0.6.1] - 2026-12-30

### Fixed

- Accordion now opens only one section at a time, matching its documented single-open behavior (behavior change aligned to docs).
- Button `href` anchors now honor `disabled` and block activation while `loading`.
- Chip now defaults to the selectable filter chip variant; `selected`, `onchange`, `tone`, `class` and `removable` work on the default path, with `removable` defaulting to false.
- CommandComposer now honors `maxHeight` values above 128px instead of applying a fixed cap.
- EntityRow no longer fires row `onclick` when a nested button, link or input is clicked.
- ImageEditor resets its close state on reopen and programmatic close so the next dialog close correctly fires `oncancel`.
- Menu keyboard roving now skips disabled items.
- Pagination guards `perPage <= 0` and clamps out-of-range pages, preventing infinite loops.
- Progress renders the supplied `value` on first paint with bar width and displayed percentage in agreement.
- SearchField now fires `onSearch` on Enter/form submit and preserves `onclear`.
- TextArea now forwards `rows` and `placeholder` to the inner textarea.

### Added

- Component test suite (Vitest + @testing-library/svelte) covering all 54 catalog components, including regression tests for every fix above; `npm test` is wired into `npm run check`.

### Changed

- Component registry metadata updated to match component source (defaults, omitted props, descriptions and prop types).

## [0.6.0] - 2026-12-30

### Changed — breaking

- **Breaking:** the root entry no longer exports shell/landing/pages/stores/config/formatNaira/sidaSettings. Use `sida-design-system/kit` for SvelteKit/product-scoped exports. Root is now Svelte + Tailwind only.

### Added

- New `sida-design-system/kit` entry exporting the product shell, landing components, page renderer, workflows, InfoNET layer, product config/registration, stores and `formatNaira`/InfoNET date helpers.
- `scripts/guard-core-boundary.mjs` guard: components and foundation cannot reference `$app/`, `$env/`, network I/O primitives.
- `CHANGELOG.md`, optional `@sveltejs/kit` peer metadata, and CI with bare Svelte + Vite and SvelteKit fixture smoke tests.

### Changed

- Core metadata now matches the 54 discovered `components/*.svelte` files; removed stale HeroStage, InfoNetEditor and InfoNetAdminList entries.
- `ConfirmDialog` default danger copy is product-neutral; `ContentSection` moved to core foundation types; NGN and InfoNET deadline helpers moved from `foundation/format.ts` to `config/format.ts`; `YrkaWorking` fills use `--sida-brand-orange`/`--sida-brand-green`.
- engines.node moved from >=20.0.0 to >=20.19 (Vite 8 / Svelte 5 practical floor).

## [0.5.0] - 2026-12-30

### Added

- `Checkbox` bare mode with an aria-labelled control and no label column.
- `FloatingInput` native fieldset/legend notch with a transparent, surface-independent input.
- `FloatingInput` forwards `oninput`, `onchange` and rest props.
- `NavItem` optional expandable children group with child guide rail and sliding active indicator.
- `NavItem` `href` anchor variant with `data-sida-nav-item`.
- `BackNavigation` `href` prop; `EntityRow` `href` and `onclick` props.
- `Card` optional children body slot.
- `InlineError` `dismissible` prop.
- `IconButton` `ghost` variant.
- `Chip` `onchange` callback and `SearchField` `onclear` callback.
- `Progress` indeterminate mode.
- `SegmentedControl` `overflow` scroll option.
- Design tokens: `--sida-state-hover`, `--sida-font-mono` and `--sida-font-size-*`.

### Changed

- `Select` and `TextArea` migrated to the native fieldset/legend notch via `fieldBase`.
- `Table` row and header selection now use the SIDA `Checkbox`.
- `NavItem` hover background now uses the new `--sida-state-hover` token on panel surfaces.
- Pinned `@lucide/svelte` to `1.94.0` to avoid the incomplete `1.97.0` dist entrypoint.

### Fixed

- Aligned fieldset/legend notch and input text vertically for fields.
- Slider knob radius set to 4px with square 2px-radius thumbs to match knobs.
- Slider thumb-travel fill width corrected.
- Demo registry registration made explicit for production builds.

### Docs

- Added the getting-started onboarding page and folded in integration findings.
- Corrected `StepIndicator` `current` prop docs to state it is 1-based.

## [0.4.0]

- backfilled — no notes available.

## [0.3.1]

- backfilled — no notes available.

## [0.3.0]

- backfilled — no notes available.
