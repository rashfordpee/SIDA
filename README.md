# YOUreka SIDA — Coded UX Design System

System Interface Design Architecture. A mobile-first coded UX design system, shipped as a versioned package: one shared shell, one product per deployment.

Two reference products (PayIQue, ClinIQx) prove the model — each registers into the Shell and lives at its own URL:

- **PayIQue** — payments, requests, wallet, receipts (`product-payique`, green accent)
- **ClinIQx** — appointments, patients, records, billing (`product-cliniqx`, cyan accent)

> **Fresh clean-room build.** This workspace was intentionally empty. Nothing was imported, migrated, or borrowed from any previous SIDA / Cedar / SvelteKit / Carbon experiment. The prototype starts from this specification only.

## Install (consumers)

SIDA ships on the public npm registry as `sida-design-system` — no token, no registry config. Requires Node.js 20.19 or newer.

There are two install paths on the same package and stylesheet:

- **Root entry (`sida-design-system`) — Svelte + Tailwind only.** Uses Svelte 5 and Tailwind CSS 4; no SvelteKit app is required. Import components, core utilities and generic prop types from `sida-design-system`.
- **Kit entry (`sida-design-system/kit`) — adds SvelteKit.** For the shell, landing, page rendering, workflows, InfoNET, product stores/config and `formatNaira`/date helpers. Requires SvelteKit 2.

```sh
npm install sida-design-system
```

SIDA uses Tailwind CSS 4 syntax, so install Tailwind and its Vite plugin, then register the plugin in `vite.config.ts` before `sveltekit()` (or before `svelte()` in a bare Svelte Vite app):

```sh
npm install -D tailwindcss @tailwindcss/vite
```

```ts
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()]
});
```

For a bare Svelte app without SvelteKit, use `svelte()` from `@sveltejs/vite-plugin-svelte` instead of `sveltekit()`; the root entry's import graph has no SvelteKit runtime imports.

In your app CSS, import Tailwind first, then SIDA (that is the whole CSS setup):

```css
@import 'tailwindcss';
@import 'sida-design-system/styles.css';
```

Seed the persisted theme before first paint in `app.html` (render `SIDA_THEME_INIT_SCRIPT` from the package root if you generate `app.html` programmatically):

```html
<script>
	try {
		var s = JSON.parse(localStorage.getItem('sida:settings') || '{}');
		var root = document.documentElement;
		root.classList.add('theme-' + (s.theme || 'light'));
		if (s.product) root.classList.add('sida-product-' + s.product);
		root.classList.add('font-size-' + (s.fontSize || 'default'));
		root.classList.add('sida-preload');
	} catch (e) {
		/* storage unavailable — SSR defaults stand */
	}
</script>
```

Then import from the entry that matches your app:

```js
// Root entry — Svelte + Tailwind only (works with or without SvelteKit)
import { Button, Progress, toasts } from 'sida-design-system';

// Kit entry — SvelteKit required (shell, landing, pages, stores, config)
import { Shell, defineProduct, registerProduct, sidaSettings } from 'sida-design-system/kit';
```

Use `@lucide/svelte` (not `lucide-svelte`) and `@fontsource-variable/ibm-plex-sans` (not the static `@fontsource/ibm-plex-sans`).

Requires Svelte 5 and Tailwind v4 (peer dependencies). SvelteKit 2 is optional and required only for the `sida-design-system/kit` entry. The full quickstart, requirements, and pitfalls live in the docs (`/docs/getting-started`).

## Develop this repo

```sh
npm install
npm run dev        # SvelteKit dev server
npm run check      # svelte-check (types + a11y)
npm run build      # production build
```

Releases publish to npm on version tags (`v*`) via GitHub Actions; see `.github/workflows/publish.yml`.

## The concept

SIDA provides **one recognisable YOUreka experience across products.** Product configuration — navigation, hot actions, InfoNET, command suggestions, accent — registers into the same shell, the same components, and the same interaction discipline. One shared shell, one product per deployment — each product lives at its own URL.

## The spatial doctrine

> Navigate from the left. Transact at the centre. Stay informed from the right.

The semantic regions are the **Context Bar**, **Product Navigation**, the **Transactional Mainframe**, and **InfoNET**. On desktop they occupy the classic three-column SIDA layout with the mainframe receiving layout priority. On mobile the regions stay semantically identical but reposition responsively: navigation collapses into a left drawer, InfoNET into a right/bottom sheet, and the mainframe remains the primary surface.

## The hybrid law

> Use conversation to understand intent. Use structured interfaces to complete work.

The **Command Centre** is the front door — a prominent composer where you can ask, find, discover, and initiate. It is *not* the room where every transaction happens. When the composer understands an intent, the mainframe transforms into the **right structured workflow** (Make Payment, Book Appointment) with steps, back/continue, inline validation, an editable review and a leave-with-confirmation prompt. Intent recognition is deliberately simple predefined matching — no real AI, and the composer discloses that commands are demo-only.

## Carbon

Carbon is being used as a **research, interaction and accessibility reference only** — focus management, keyboard behaviour, form structure, validation, component states, token architecture. It is not visually copied and is not a dependency of this prototype.

## Tailwind

Tailwind is the **styling implementation layer**. The visual system is governed by **semantic SIDA tokens** (`src/lib/sida/foundation/tokens.css`): brand and product accents, surfaces, text, borders, status, radius, spacing, elevation, focus and motion, plus light/dark theme and visual-tone mappings. Tailwind utilities consume those variables through the `@theme inline` bridge — no arbitrary per-component hex values, no random radii or spacing.

## Text + pill alignment

Adjacent text + pill compositions (**e.g. `InfoNET [3 new]`**) use **visual centre alignment, not baseline alignment**. `Pill.svelte` is the single shared pill/badge/count component and owns its own internal centring, size, typography, radius and semantic tone (`inline-flex items-center justify-center whitespace-nowrap`); the **parent row** centres the Pill relative to neighbouring text via `display:flex; align-items:center`. Do not introduce `vertical-align`, baseline alignment, or manual offsets for text+pill rows. Things that *look* pill-shaped but are not pills — command chips, filter tabs, action buttons, step indicators, presence dots, avatar/monogram tiles — keep their own components and are deliberately **not** replaced by `Pill`.

## Mobile

Mobile is the **architectural starting point** (≈360×800), not a shrink of a desktop layout. The shell, navigation, command centre, workflows and InfoNET are all designed mobile-first; desktop emerges by adding behaviour at larger breakpoints.

> **Navigation deviation (documented):** the human-centered design standard defaults to a persistent mobile bottom navigation and warns against hamburger menus. This prototype deliberately keeps the **left product rail / drawer** on all sizes, because the SIDA spatial doctrine — *navigate from the left, transact at the centre, stay informed from the right* — prescribes the rail as the product's navigation home. The deviation is project-led, not accidental.

## Prototype limitations

This is an interactive UX concept, a design-engineering exploration and a reusable-shell demonstration. Everything is **mock**: products, commands, transactions, appointments, patients, bills, receipts and data. There is no backend, database, real authentication, real payment processing, real medical data, or LLM integration, and there are no real health records.

- **No** Vue, Carbon Components, Carbon Icons or other UI frameworks.
- **No** gradients, invented purple branding, or hard-coded visual values.
- Shipped as the versioned `sida-design-system` package; the demo products are reference integrations, not production deployments.