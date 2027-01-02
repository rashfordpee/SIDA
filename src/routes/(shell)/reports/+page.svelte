<script lang="ts">
	import PageHeader from '$lib/sida/shell/PageHeader.svelte';
</script>

<div class="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-8">
	<PageHeader
		title="Reports"
		description="A second sample route served by the same AppShell layout."
	/>

	<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-5">
		<p class="text-sm leading-relaxed text-ink-secondary">
			On mobile, navigation opens in a Drawer from AppHeader and closes after choosing a page.
		</p>
	</div>
</div>
