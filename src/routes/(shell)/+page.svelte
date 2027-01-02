<script lang="ts">
	import Button from '$lib/sida/components/Button.svelte';
	import PageHeader from '$lib/sida/shell/PageHeader.svelte';
</script>

<div class="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-8">
	<PageHeader
		title="Overview"
		description="Props-driven shell composition over ordinary SvelteKit routes — no registry lookup."
	>
		{#snippet actions()}
			<Button href="/projects">Open projects</Button>
		{/snippet}
	</PageHeader>

	<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-5">
		<h2 class="text-sm font-semibold text-ink">Dashboard shell</h2>
		<p class="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
			This route renders AppShell with AppHeader, SideNav and PageHeader. Navigation comes from
			a plain items array; each destination is a real SvelteKit route.
		</p>
	</div>
</div>
