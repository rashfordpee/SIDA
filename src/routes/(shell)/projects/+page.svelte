<script lang="ts">
	import PageHeader from '$lib/sida/shell/PageHeader.svelte';
</script>

<div class="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-8">
	<PageHeader
		title="Projects"
		description="A sample route nested under the props-driven shell."
	/>

	<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-5">
		<p class="text-sm leading-relaxed text-ink-secondary">
			The Workspace group in SideNav expands automatically when this route is active, and the
			Projects row carries a badge.
		</p>
	</div>
</div>
