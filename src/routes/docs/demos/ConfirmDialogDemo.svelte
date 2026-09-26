<script lang="ts">
	import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	let open = $state(false);
	let done = $state(false);
</script>

<div class="flex min-h-[220px] flex-col items-start justify-center gap-3">
	<Button variant="danger" onclick={() => (open = true)}>Delete record</Button>
	{#if done}
		<p class="text-sm text-success">Record deleted (demo).</p>
	{/if}

	<ConfirmDialog
		bind:open
		title="Delete this record?"
		description="This permanently removes the record and its audit trail from this workspace."
		confirmLabel="Delete permanently"
		onCancel={() => (done = false)}
		onConfirm={() => (done = true)}
	/>
</div>