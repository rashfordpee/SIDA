<script lang="ts">
	import { ArrowRight, Compass, LayoutDashboard, Link2 } from '@lucide/svelte';
	import CodeBlock from './CodeBlock.svelte';
	import SearchField from '$lib/sida/components/SearchField.svelte';
	import Table from '$lib/sida/components/Table.svelte';
	import type { TableColumn } from '$lib/sida/components/Table.svelte';
	import { getComponentsByCategory } from '$docs/componentRegistry';
	import pkg from '../../../package.json';

	const grouped = getComponentsByCategory();
	const allComponents = grouped.flatMap((group) =>
		group.components.map((component) => ({
			...component,
			className: group.category.label
		}))
	);
	const componentCount = allComponents.length;
	const version = pkg.version;
	const bugfixCount = 11;
	const testCount = 224;

	let filter = $state('');
	const filterTerm = $derived(filter.trim().toLowerCase());
	const filteredComponents = $derived(
		filterTerm
			? allComponents.filter((component) =>
					[component.name, component.className, component.origin ?? '']
						.join(' ')
						.toLowerCase()
						.includes(filterTerm)
				)
			: allComponents
	);

	const columns: TableColumn[] = [
		{ id: 'name', label: 'Component' },
		{ id: 'class', label: 'Class' },
		{ id: 'origin', label: 'Origin' }
	];
	const rows = $derived(
		filteredComponents.map((component) => ({
			id: component.id,
			name: component.name,
			class: component.className,
			origin: component.origin ?? '—'
		}))
	);
	function getRowId(row: Record<string, unknown>): string {
		return String(row.id);
	}
</script>

<svelte:head>
	<title>SIDA Documentation — Overview</title>
	<meta
		name="description"
		content="SIDA overview: install the Svelte + Tailwind root or the SvelteKit kit, update the package, browse all 54 components, and read the 0.6.0/0.6.1 migration notes."
	/>
</svelte:head>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section id="what-is-sida" class="mb-12 flex scroll-mt-16 flex-col gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-ink">SIDA Documentation</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			SIDA is a mobile-first coded UX design system for Svelte 5: semantic tokens,
			accessible components, and a shared kit for SvelteKit applications. The root
			entry is Svelte + Tailwind only; the kit entry adds SvelteKit/product-scoped
			exports.
		</p>
	</section>

	<section id="install" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Install</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Requires Node.js 20.19 or newer, Svelte 5, and Tailwind CSS 4. The two
			paths share one package and one stylesheet. SvelteKit 2 is required only
			when you import from <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>.
		</p>
		<div class="flex flex-col gap-4">
			<div class="flex flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<h3 class="text-sm font-semibold text-ink">Root — Svelte + Tailwind only</h3>
				<p class="text-xs leading-relaxed text-ink-secondary">
					Components, core utilities and generic prop types. Works in a bare
					Svelte + Vite app with no SvelteKit runtime.
				</p>
				<CodeBlock
					code={`npm install sida-design-system\nnpm install -D tailwindcss @tailwindcss/vite\n\nimport { Button, toasts } from 'sida-design-system';`}
					label="Copy root install and import"
				/>
			</div>
			<div class="flex flex-col gap-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<h3 class="text-sm font-semibold text-ink">Kit — adds SvelteKit</h3>
				<p class="text-xs leading-relaxed text-ink-secondary">
					The root plus the product shell, landing, pages, workflows, InfoNET,
					stores and product config/registration.
				</p>
				<CodeBlock
					code={`npm install sida-design-system\nnpm install -D tailwindcss @tailwindcss/vite\n\nimport { Shell, defineProduct, registerProduct } from 'sida-design-system/kit';`}
					label="Copy kit install and import"
				/>
			</div>
		</div>
		<div class="mt-4 max-w-2xl rounded-[var(--sida-radius-sm)] border border-warning/30 bg-warning-subtle px-4 py-3">
			<p class="text-sm leading-relaxed text-ink-secondary">
				<strong class="font-semibold text-ink">Missing Tailwind Vite plugin:</strong>
				if <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@tailwindcss/vite</code>
				is not installed or <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">tailwindcss()</code>
				is not registered before <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sveltekit()</code>
				(or <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">svelte()</code>)
				in <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">vite.config.ts</code>,
				Vite errors on <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@theme inline</code>
				and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@source</code>,
				and components render unstyled.
			</p>
		</div>
	</section>

	<section id="update" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Update</h2>
		<p class="mb-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Update to the latest published version with:
		</p>
		<CodeBlock code="npm i sida-design-system@latest" prefix="$" label="Copy update command" />
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The 0.6.0 release moved product-scoped exports out of the root entry; see
			<a
				href="#migration"
				class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>Migration notes</a
			>.
		</p>
	</section>

	<section id="sveltekit" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">
			Already have a SvelteKit project?
		</h2>
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Install the package and Tailwind’s Vite plugin, register
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">tailwindcss()</code>
			before <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sveltekit()</code>,
			then import Tailwind before SIDA’s stylesheet:
		</p>
		<CodeBlock
			code={`npm install sida-design-system\nnpm install -D tailwindcss @tailwindcss/vite\n\n// vite.config.ts\nimport tailwindcss from '@tailwindcss/vite';\nimport { sveltekit } from '@sveltejs/kit/vite';\nexport default defineConfig({\n\tplugins: [tailwindcss(), sveltekit()]\n});\n\n/* src/app.css */\n@import 'tailwindcss';\n@import 'sida-design-system/styles.css';`}
			label="Copy SvelteKit setup"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Seed persisted theme/font-size scopes before first paint with
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">SIDA_THEME_INIT_SCRIPT</code>
			from <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system</code>,
			or paste the equivalent script into <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">src/app.html</code>
			before <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">%sveltekit.head%</code>.
			Release <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-preload</code>
			on mount. SvelteKit 2.x is currently required for
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>.
		</p>
	</section>

	<section id="components" class="mb-12 scroll-mt-16">
		<p class="mb-4 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			All {componentCount} catalog components. Filter by name, class or origin, or
			open a component for its props, guidelines and live example.
		</p>
		<SearchField
			class="mb-4 max-w-sm"
			label="Filter components"
			placeholder="Filter components…"
			bind:value={filter}
		/>
		<Table
			{columns}
			{rows}
			{getRowId}
			minWidth="36rem"
			emptyText="No components match that filter"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'name'}
					<a
						href="/docs/components/{row.id}"
						class="inline-flex items-center gap-1 font-medium text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{String(row.name)}
						<ArrowRight class="size-3.5" aria-hidden="true" />
					</a>
				{:else if column.id === 'origin'}
					<span class="text-ink-secondary capitalize">{String(row.origin)}</span>
				{:else}
					<span class="text-ink-secondary">{String(row.class)}</span>
				{/if}
			{/snippet}
		</Table>
	</section>

	<section id="stats" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">At a glance</h2>
		<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
			<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<p class="text-2xl font-semibold tracking-tight text-ink">{componentCount}</p>
				<p class="text-xs text-ink-tertiary">Catalog components</p>
			</div>
			<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<p class="text-2xl font-semibold tracking-tight text-ink">{bugfixCount}</p>
				<p class="text-xs text-ink-tertiary">Bugfixes in 0.6.1</p>
			</div>
			<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<p class="text-2xl font-semibold tracking-tight text-ink">{version}</p>
				<p class="text-xs text-ink-tertiary">Current version</p>
			</div>
			<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
				<p class="text-2xl font-semibold tracking-tight text-ink">{testCount}</p>
				<p class="text-xs text-ink-tertiary">Tests passing</p>
			</div>
		</div>
	</section>

	<section id="migration" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Migration notes</h2>
		<div class="flex flex-col gap-8">
			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">0.6.0 — root entry moved kit symbols to /kit</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Shell, landing, pages, stores, config and formatNaira/sidaSettings now
					import from <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>;
					the root entry is Svelte + Tailwind only.
				</p>
				<div class="flex flex-col gap-3">
					<CodeBlock
						code={`import { Shell, defineProduct, sidaSettings } from 'sida-design-system';`}
						label="Copy 0.6.0 before import"
					/>
					<CodeBlock
						code={`import { Shell, defineProduct, sidaSettings } from 'sida-design-system/kit';`}
						label="Copy 0.6.0 after import"
					/>
				</div>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">0.6.1 — Chip default variant and removable default</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Chip</code>
					now defaults to <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">variant="chip"</code>
					and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">removable=false</code>;
					pass <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">variant="tag"</code>
					to keep the old removable label treatment.
				</p>
				<div class="flex flex-col gap-3">
					<CodeBlock
						code={`<Chip label="Design" onremove={remove} />`}
						label="Copy 0.6.1 Chip before"
					/>
					<CodeBlock
						code={`<Chip label="Design" />\n<Chip label="Design" variant="tag" removable onremove={remove} />`}
						label="Copy 0.6.1 Chip after"
					/>
				</div>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">0.6.1 — Accordion opens one section at a time</h3>
				<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
					Opening a section now closes the previously open section. Before 0.6.1,
					multiple sections could remain open at once.
				</p>
				<div class="flex flex-col gap-3">
					<CodeBlock
						code={`<Accordion items={items} /> // before: multiple sections could stay open`}
						label="Copy 0.6.1 Accordion before"
					/>
					<CodeBlock
						code={`<Accordion items={items} /> // after: opening one closes the rest`}
						label="Copy 0.6.1 Accordion after"
					/>
				</div>
			</div>
		</div>
	</section>

	<section id="go-deeper" class="scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Go deeper</h2>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<a
				href="/docs/principles"
				class="flex flex-col gap-2 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="flex items-center gap-2 text-sm font-semibold text-ink">
					<Compass class="size-4 shrink-0 text-accent-text" aria-hidden="true" />
					Design Principles
				</span>
				<span class="text-xs leading-relaxed text-ink-secondary">
					The rules every component and product surface follows.
				</span>
			</a>
			<a
				href="/docs/shells"
				class="flex flex-col gap-2 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="flex items-center gap-2 text-sm font-semibold text-ink">
					<LayoutDashboard class="size-4 shrink-0 text-accent-text" aria-hidden="true" />
					Shells
				</span>
				<span class="text-xs leading-relaxed text-ink-secondary">
					The Shell contract and kit entry points.
				</span>
			</a>
			<a
				href="/docs/landing-seo"
				class="flex flex-col gap-2 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="flex items-center gap-2 text-sm font-semibold text-ink">
					<Link2 class="size-4 shrink-0 text-accent-text" aria-hidden="true" />
					Landing deep linking &amp; SEO recipe
				</span>
				<span class="text-xs leading-relaxed text-ink-secondary">
					Routes, anchors, metadata, sitemap, and media for landing pages.
				</span>
			</a>
		</div>
	</section>
</div>
