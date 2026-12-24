<script lang="ts">
	import { Bot, Compass, LayoutDashboard } from '@lucide/svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Pill from '$lib/sida/components/Pill.svelte';
</script>

<svelte:head>
	<title>Start here — SIDA Documentation</title>
	<meta
		name="description"
		content="Start here: what SIDA is, how to install it, and where to browse the component library."
	/>
</svelte:head>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section id="start-here" class="mb-12 flex flex-col gap-3 scroll-mt-6">
		<div class="flex flex-wrap items-center gap-2">
			<Pill tone="accent" size="sm" variant="subtle">Start here</Pill>
			<Pill tone="neutral" size="sm" variant="subtle">Svelte 5</Pill>
			<Pill tone="neutral" size="sm" variant="subtle">Token-driven</Pill>
		</div>
		<h1 class="text-3xl font-semibold tracking-tight text-ink">SIDA Documentation</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			SIDA is a mobile-first coded UX design system for Svelte 5 and SvelteKit:
			accessible components, semantic design tokens, and one composable product
			shell shared by every YOUreka product. Register a product into the shell and
			build its screens from the same components and tokens.
		</p>
		<div class="mt-2 flex flex-wrap items-center gap-2">
			<Button href="/docs/getting-started">Getting started</Button>
			<Button href="/docs/components" variant="secondary">Browse components</Button>
		</div>
	</section>

	<section id="go-deeper" class="scroll-mt-6">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Go deeper</h2>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			<a
				href="/docs/principles"
				class="flex flex-col gap-2 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="flex items-center gap-2 text-sm font-semibold text-ink">
					<Compass class="size-4 shrink-0 text-accent-text" aria-hidden="true" />
					Design Principles
				</span>
				<span class="text-xs leading-relaxed text-ink-secondary">
					The rules every component and product surface follows, with file references.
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
					The shared app frame: its regions, responsive behaviour, and exported state.
				</span>
			</a>
			<a
				href="/docs/building-with-ai"
				class="flex flex-col gap-2 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<span class="flex items-center gap-2 text-sm font-semibold text-ink">
					<Bot class="size-4 shrink-0 text-accent-text" aria-hidden="true" />
					Building with AI
				</span>
				<span class="text-xs leading-relaxed text-ink-secondary">
					Fill in the product spec template and hand it to a coding agent.
				</span>
			</a>
		</div>
	</section>
</div>
