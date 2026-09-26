<script lang="ts">
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	let open = $state(false);
</script>

<div class="flex min-h-[220px] flex-col items-start justify-center gap-4">
	<Button onclick={() => (open = true)}>Open dialog</Button>

	<Dialog bind:open title="Reset workspace preferences">
		<p class="text-sm leading-relaxed text-ink-secondary">
			This resets navigation, theme and notification settings back to their defaults for this workspace.
		</p>
		{#snippet actions()}
			<Button variant="secondary" onclick={() => (open = false)}>Cancel</Button>
			<Button onclick={() => (open = false)}>Reset preferences</Button>
		{/snippet}
	</Dialog>
</div>