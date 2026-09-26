<script lang="ts">
	import Drawer from '$lib/sida/components/Drawer.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	let open = $state(false);
</script>

<div class="flex min-h-[220px] flex-col items-start justify-center gap-4">
	<Button onclick={() => (open = true)}>Open drawer</Button>

	<Drawer bind:open position="right" title="Drawer title">
		<p class="text-sm leading-relaxed text-ink-secondary">
			Drawers are for supplementary content that sits alongside the main view —
			slide-in panels, detail views or context menus.
		</p>
	</Drawer>
</div>