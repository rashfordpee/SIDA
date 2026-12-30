# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
