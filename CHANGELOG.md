# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed — breaking

- The root entry `sida-design-system` no longer exports shell/landing/pages/stores/config/`formatNaira`/`sidaSettings`; use `sida-design-system/kit` for SvelteKit/product-scoped exports. The root entry is now Svelte + Tailwind only with zero `$app/*`/`$env/*` runtime coupling.

### Added

- New `sida-design-system/kit` entry exporting the product shell, landing components, page renderer, workflows, InfoNET layer, product config/registration, stores and `formatNaira`/InfoNET date helpers.
- `scripts/guard-core-boundary.mjs` guard: components and foundation cannot reference `$app/`, `$env/`, network I/O primitives.
- `CHANGELOG.md`, optional `@sveltejs/kit` peer metadata, and CI with bare Svelte + Vite and SvelteKit fixture smoke tests.

### Changed

- Core metadata now matches the 54 discovered `components/*.svelte` files; removed stale HeroStage, InfoNetEditor and InfoNetAdminList entries.
- `ConfirmDialog` default danger copy is product-neutral; `ContentSection` moved to core foundation types; NGN and InfoNET deadline helpers moved from `foundation/format.ts` to `config/format.ts`; `YrkaWorking` fills use `--sida-brand-orange`/`--sida-brand-green`.
- engines.node moved from >=20.0.0 to >=20.19 (Vite 8 / Svelte 5 practical floor).

## [0.4.0] - 2026-12-19

### Added

- Component API additions including Avatar status badge, Marquee optional children, Timer container/digits, Tracker/Toast updates, ImageEditor docs demo, and the `@lucide/svelte` icon migration.
- Motion tokens, pagination transitions, Menu native auto-flip, ConfirmDialog `footerAlign`, Toast/Modal and overlay refinements.

## [0.3.1] - 2026-12-18

### Changed

- Completed component metadata with origins, JSDoc and the metadata guard.
- Refreshed the package lockfile for 0.3.1.

## [0.3.0] - 2026-12-16

### Added

- Public npm install flow for `sida-design-system` with install, theme-seeding and SvelteKit 2 pin documentation.
