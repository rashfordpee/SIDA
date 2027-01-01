<script lang="ts">
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import EntityRow from '$lib/sida/components/EntityRow.svelte';

	let open = $state(false);
</script>

<div class="flex min-h-[220px] flex-col items-start justify-center gap-4">
	<Button onclick={() => (open = true)}>Open drawer</Button>

	<Drawer bind:open position="right" title="Project details">
		<div class="space-y-4 text-sm leading-relaxed text-ink-secondary">
			<p>
				Drawers are for supplementary content that sits alongside the main view —
				slide-in panels, detail views or context menus. This body scrolls while the
				owner row stays pinned at the bottom.
			</p>
			{#each Array(8) as _, i}
				<div class="rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-3">
					<p class="font-medium text-ink">Detail {i + 1}</p>
					<p class="mt-1 text-xs">Supporting information for this part of the record.</p>
				</div>
			{/each}
		</div>
		{#snippet footer()}
			<EntityRow name="Ada Lovelace" meta="Project owner">
				{#snippet action()}
					<Button size="small" variant="secondary" onclick={() => (open = false)}>Done</Button>
				{/snippet}
			</EntityRow>
		{/snippet}
	</Drawer>
</div>
