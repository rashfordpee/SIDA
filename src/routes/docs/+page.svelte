<script lang="ts">
	import { getComponentsByCategory } from '$docs/componentRegistry';
	import Button from '$lib/sida/components/Button.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
	import Table from '$lib/sida/components/Table.svelte';
	import type { TableColumn } from '$lib/sida/components/Table.svelte';
	import CodeBlock from './CodeBlock.svelte';

	/** Live demo URL, set when the demo deploys. Empty = show inert text. */
	const DEMO_URL = '';

	const grouped = getComponentsByCategory();
	const allComponents = grouped.flatMap((g) => g.components);

	const columns: TableColumn[] = [
		{ id: 'name', label: 'Component' },
		{ id: 'category', label: 'Category' },
		{ id: 'description', label: 'Description' }
	];

	const rows = allComponents.map((c) => ({
		id: c.id,
		name: c.name,
		category: c.category,
		description: c.tagline
	}));

	function getRowId(row: Record<string, unknown>): string {
		return String(row.id);
	}
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<!-- Hero -->
	<section class="mb-12 flex flex-col gap-3">
		<div class="flex flex-wrap items-center gap-2">
			<Pill tone="accent" size="sm" variant="subtle">Svelte 5</Pill>
			<Pill tone="neutral" size="sm" variant="subtle">Runes</Pill>
			<Pill tone="neutral" size="sm" variant="subtle">Token-driven</Pill>
		</div>
		<h1 class="text-3xl font-semibold tracking-tight text-ink">SIDA Component Library</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The shared design system behind PayIQue, ClinIQx, and every YOUreka product.
			One app frame, one set of design tokens, one library of accessible Svelte 5
			components. Every component passes through the Component Lab — SIDA's testing
			gallery — before it reaches production.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs/components/Button">Browse components</Button>
			<Button href="#installation" variant="secondary">Get started</Button>
		</div>
	</section>

	<!-- Installation -->
	<section id="installation" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Installation (into a SvelteKit project)</h2>

		<div class="flex flex-col gap-6">
			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">0. Create a SvelteKit project</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					SIDA installs into an existing SvelteKit app. If you don't have one yet,
					create it first:
				</p>
				<CodeBlock
					code={`npx sv create my-product\ncd my-product`}
					prefix="$"
					label="Copy project scaffold commands"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Answer the prompts (SvelteKit, TypeScript, no extras needed). You now
					have a project with a package.json, a src/ directory, and a dev server.
					SIDA currently requires SvelteKit 2.x. If sv create installed 3.x,
					downgrade both Kit and adapter-auto together before continuing:
				</p>
				<CodeBlock
					code={`npm install @sveltejs/kit@2 @sveltejs/adapter-auto@6 --save-exact`}
					prefix="$"
					label="Copy SvelteKit 2 pin command"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Both are needed — downgrading Kit alone leaves adapter-auto 8 stranded
					on Kit 3, and npm rejects the install. SIDA's Kit 3 support is in
					progress; this note will be removed when the migration ships. Then continue below.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">1. Install</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					SIDA ships on the public npm registry — no token, no registry config:
				</p>
				<CodeBlock code="npm install sida-design-system" prefix="$" label="Copy install command" />
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">2. Wire the stylesheet</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					In your app CSS, import Tailwind first, then SIDA. That is the
					whole CSS setup — the SIDA import carries the tokens, the
					Tailwind bridge, the component base layer, the typeface, and
					the component scan:
				</p>
				<CodeBlock
					code={`@import 'tailwindcss';\n@import 'sida-design-system/styles.css';`}
					label="Copy stylesheet setup"
				/>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">3. Seed the theme before first paint</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					SIDA persists theme, product, and font size, and the scopes
					must land on
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{'<html>'}</code>
					before first paint — otherwise the app flashes the wrong
					theme on reload. Paste this script into your
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">app.html</code>
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">{'<head>'}</code>,
					before
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">%sveltekit.head%</code>:
				</p>
				<CodeBlock
					code={`<script>\n\ttry {\n\t\tvar s = JSON.parse(localStorage.getItem('sida:settings') || '{}');\n\t\tvar root = document.documentElement;\n\t\troot.classList.add('theme-' + (s.theme || 'light'));\n\t\tif (s.product) root.classList.add('sida-product-' + s.product);\n\t\troot.classList.add('font-size-' + (s.fontSize || 'default'));\n\t\troot.classList.add('sida-preload');\n\t} catch (e) {\n\t\t/* storage unavailable — SSR defaults stand */\n\t}\n<\/script>`}
					label="Copy theme seeder script"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					The identical script ships in the package as
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">SIDA_THEME_INIT_SCRIPT</code>
					— render that constant if you generate
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">app.html</code>
					programmatically.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">4. Import</h3>
				<CodeBlock code={`import { Button, Progress, Shell, toasts } from 'sida-design-system';`} label="Copy import snippet" />
				<p class="text-sm leading-relaxed text-ink-secondary">
					The package root exports everything: all
					components, the shell pieces
					(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>,
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Header</code>,
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">CommandCentre</code>…),
					ready-made workflows
					(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">MakePayment</code>,
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">BookAppointment</code>),
					landing components, and utilities
					(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">toasts</code>,
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sidaSettings</code>,
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">formatNaira</code>…).
					Each component page shows its own exact import line.
				</p>
			</div>
		</div>

		<p class="mt-6 text-sm leading-relaxed text-ink-tertiary">
			SIDA needs Svelte 5 — runes mode is forced on. Peer dependencies are
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">svelte ^5.56</code>,
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@sveltejs/kit ^2.63</code>,
			and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">tailwindcss ^4</code>.
			Styling is token-driven: style utilities point at SIDA design tokens — named
			values for colors, spacing and radii — so components follow the active theme
			and product accent automatically.
		</p>
	</section>

	<!-- See it live -->
	<section id="see-it-live" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">See it live</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The deployed demo runs the documented patterns end to end — switch
			products, open a row-actions menu, submit an empty view. When docs and
			demo disagree, the docs are wrong:
			{#if DEMO_URL}
				<a href={DEMO_URL} class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent">open the live demo</a>
			{:else}
				<span class="font-semibold text-ink-tertiary">Demo URL — to be supplied</span>
			{/if}
			and file the discrepancy.
		</p>
	</section>

	<!-- Core design principles -->
	<section id="principles" class="mb-12 scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Core design principles</h2>
		<div class="flex flex-col gap-6">
			<div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
				<div>
					<h3 class="mb-1.5 text-sm font-semibold text-ink">Token-driven styling</h3>
					<p class="text-sm leading-relaxed text-ink-secondary">
						Every style points at a named SIDA token: surfaces, text, status colors,
						corner radii, and a 4px spacing grid. No made-up hex values. No off-grid
						spacing. Switching theme or product accent swaps the same tokens everywhere
						at once.
					</p>
				</div>
				<div>
					<h3 class="mb-1.5 text-sm font-semibold text-ink">Svelte 5 runes</h3>
					<p class="text-sm leading-relaxed text-ink-secondary">
						Components use Svelte 5 building blocks:
						<code class="font-mono text-xs">$state</code>,
						<code class="font-mono text-xs">$derived</code> and snippets, throughout.
					</p>
				</div>
				<div>
					<h3 class="mb-1.5 text-sm font-semibold text-ink">Accessible by default</h3>
					<p class="text-sm leading-relaxed text-ink-secondary">
						Accessibility is built in, not bolted on. Every component ships with proper
						roles and labels, keyboard support, focus trapping where needed, and
						<code class="font-mono text-xs">prefers-reduced-motion</code> support.
					</p>
				</div>
				<div>
					<h3 class="mb-1.5 text-sm font-semibold text-ink">Origin is explicit</h3>
					<p class="text-sm leading-relaxed text-ink-secondary">
						Every component declares where it came from:
						<code class="font-mono text-xs">origin: 'lab'</code> means it passed through
						the Component Lab's testing gallery;
						<code class="font-mono text-xs">origin: 'organic'</code> means it is a
						primitive from before the Lab existed. Nothing reaches production undeclared.
					</p>
				</div>
				<div>
					<h3 class="mb-1.5 text-sm font-semibold text-ink">Progressive disclosure</h3>
					<p class="text-sm leading-relaxed text-ink-secondary">
						Show the essentials first. Advanced, raw and destructive options live one
						step away — behind a disclosure, a picker or a secondary screen. Never dump
						everything at once.
					</p>
				</div>
			</div>
			<p class="mt-4 text-sm leading-relaxed text-ink-secondary">
				<a href="/docs/principles" class="font-semibold text-accent-text underline underline-offset-2 transition hover:text-accent">Read the full Design Principles reference</a>,
				with the evidence behind each rule.
			</p>
		</div>
	</section>

	<!-- Component index -->
	<section id="components" class="scroll-mt-6">
		<h2 class="mb-1 text-lg font-semibold tracking-tight text-ink">Components</h2>
		<p class="mb-4 text-sm text-ink-tertiary">The full production library. Use the sidebar to browse by category.</p>
		<Table
			columns={columns}
			rows={rows}
			{getRowId}
			minWidth="36rem"
			emptyText="No components yet"
		>
			{#snippet cell(row, column)}
				{#if column.id === 'name'}
					<a
						href="/docs/components/{row.id}"
						class="inline-flex items-center font-medium text-accent-text transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{String(row.name)}
					</a>
				{:else if column.id === 'category'}
					<span class="text-ink-secondary">{String(row.category)}</span>
				{:else}
					<span class="text-ink-tertiary">{String(row.description)}</span>
				{/if}
			{/snippet}
		</Table>
	</section>
</div>