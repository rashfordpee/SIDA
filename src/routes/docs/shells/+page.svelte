<script lang="ts">
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import CodeBlock from '../CodeBlock.svelte';
</script>

<div class="mx-auto w-full max-w-4xl px-gutter py-8 md:px-8 lg:px-12 lg:py-10">
	<section class="mb-12 flex flex-col gap-3">
		<BackNavigation parent="Overview" href="/docs" />
		<h1 class="text-3xl font-semibold tracking-tight text-ink">Shells</h1>
		<p class="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
			The Shell contract from <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>:
			the app frame export, its props, and the registration it expects. Product
			shell surfaces, landing, workflows, InfoNET and product-specific copy are
			listed in the Kit reference callout at the bottom of this page.
		</p>
	</section>

	<section id="shell" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">The Shell export</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>
			takes a required <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">children</code>
			snippet and an optional <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">switcher</code>
			mode (<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">'auto' | 'always' | 'never'</code>).
			It owns the kit’s app chrome and responsive layout; the current view is
			passed through the children snippet. Theme and product accent scopes live
			on <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">&lt;html&gt;</code>
			as <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">theme-*</code>
			and <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-product-*</code>
			classes.
		</p>
	</section>

	<section id="prerequisites" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Prerequisites</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-ink-secondary">
			The package ships no product data: the registry starts empty. Register at
			least one product with <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">defineProduct</code>
			+ <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerProduct</code>
			from the kit entry before mounting
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">Shell</code>;
			mounting it with an empty registry throws immediately instead of rendering
			an empty frame.
		</p>
		<CodeBlock
			code={`import { defineProduct, registerProduct } from 'sida-design-system/kit';\n\nregisterProduct(defineProduct({ id: 'my-product', name: 'My Product' /* ... */ }));`}
			label="Copy product registration prerequisite"
			class="mt-4 max-w-2xl"
		/>
	</section>

	<section id="usage" class="mb-12 scroll-mt-16">
		<h2 class="mb-4 text-lg font-semibold tracking-tight text-ink">Usage</h2>
		<CodeBlock
			code={`import { Toast } from 'sida-design-system';\nimport { Shell, CommandCentre, PageRenderer, resolve } from 'sida-design-system/kit';\n\n<Shell>\n  {#if view === 'home'}\n    <CommandCentre onresolve={resolve} />\n  {:else if def}\n    <PageRenderer page={def} />\n  {/if}\n</Shell>\n<Toast />`}
			label="Copy Shell usage snippet"
			class="max-w-2xl"
		/>
		<p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			Import Tailwind then the package stylesheet in your app CSS:
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@import 'tailwindcss';</code>
			followed by
			<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">@import 'sida-design-system/styles.css';</code>.
		</p>
	</section>

	<section id="reference" class="scroll-mt-16">
		<div class="max-w-2xl rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
			<h2 class="mb-2 text-sm font-semibold text-ink">Kit reference</h2>
			<p class="text-sm leading-relaxed text-ink-secondary">
				The <code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">sida-design-system/kit</code>
				entry also exports shell state and navigation helpers
				(<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">appState</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">activeProduct</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">goToView</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">switchProduct</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">openWorkflow</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">closeWorkflow</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">resolve</code>),
				page rendering (<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">PageRenderer</code>,
				<code class="rounded-[var(--sida-radius-xs)] bg-elevated px-1.5 py-0.5 font-mono text-xs">registerPage</code>),
				landing content helpers, product workflows, the InfoNET store/editor, and
				product config/registration. Product shell regions, landing pages,
				workflows, InfoNET data and YOUreka-specific copy are product-owned; this
				page documents only the kit Shell contract.
			</p>
		</div>
	</section>

	<p class="mt-6 max-w-2xl text-sm leading-relaxed text-ink-secondary">
		Landing routes, metadata, anchors, and media:
		<a
			href="/docs/landing-seo"
			class="font-medium text-accent-text underline underline-offset-4 transition hover:text-accent"
		>
			Landing deep linking &amp; SEO recipe
		</a>.
	</p>
</div>
