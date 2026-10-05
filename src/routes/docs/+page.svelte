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
					Then continue below.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">1. Configure the GitHub Packages registry</h3>
				<p class="text-sm leading-relaxed text-ink-secondary">
					SIDA lives on GitHub Packages, not the public npm registry. That means npm
					needs a login entry before it can find the package. Get the token in place:
				</p>
				<p class="text-sm font-semibold text-ink">For local development</p>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Put your token directly in <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">~/.npmrc</code>
					(your home directory, not the project):
				</p>
				<CodeBlock
					code={`@rashfordpee:registry=https://npm.pkg.github.com/\n//npm.pkg.github.com/:_authToken=ghp_YOUR_TOKEN`}
					label="Copy local .npmrc registry config"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Replace <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ghp_YOUR_TOKEN</code>
					with a personal access token that has
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">read:packages</code>
					scope (add
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">write:packages</code>
					if you will publish). Every dev uses their own token — never share one.
					The token must be a <em>classic</em> token (starts with
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">ghp_</code>) —
					fine-grained tokens (<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">github_pat_</code>)
					do not work with GitHub Packages for npm.
				</p>
				<p class="text-sm font-semibold text-ink">For CI / build servers</p>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Reference the token as an environment variable so it isn't committed:
				</p>
				<CodeBlock
					code={`//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}`}
					label="Copy CI .npmrc registry config"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					Set <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">GITHUB_TOKEN</code>
					in your CI provider's environment settings (Vercel, GitHub Actions, etc.).
					Setting it in your terminal:
				</p>
				<CodeBlock
					code={`export GITHUB_TOKEN=ghp_YOUR_TOKEN`}
					prefix="$"
					label="Copy token export command"
				/>
				<p class="text-sm leading-relaxed text-ink-secondary">
					That sets it for the current terminal session only. To set it
					permanently, add the same line to your shell profile
					(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">~/.bashrc</code> or
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">~/.zshrc</code>).
					New terminals will pick it up automatically. For CI providers, add
					<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">GITHUB_TOKEN</code>
					to the project's environment variables in the provider's dashboard —
					not in a shell.
				</p>
				<p class="text-sm leading-relaxed text-ink-secondary">
					The token grants npm permission. It does NOT grant access to the package
					— the package owner adds you as a collaborator separately.
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">2. Install</h3>
				<CodeBlock code="npm install @rashfordpee/youreka-sida" prefix="$" label="Copy install command" />
			</div>

			<div class="flex flex-col gap-3">
				<h3 class="text-sm font-semibold text-ink">3. Import</h3>
				<CodeBlock code={`import { Button, Progress, Shell, toasts } from '@rashfordpee/youreka-sida';`} label="Copy import snippet" />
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
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">svelte ^5.56</code>
			and
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@sveltejs/kit ^2.63</code>.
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