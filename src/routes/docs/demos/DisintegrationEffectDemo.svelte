<script lang="ts">
	import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	let trigger = $state(false);
	let done = $state(false);

	function disintegrate() {
		done = false;
		trigger = true;
	}
</script>

<div class="flex flex-col items-start gap-4">
	<Button variant="danger" onclick={disintegrate}>Disintegrate</Button>
	{#if done}
		<p class="text-xs text-ink-tertiary">It dissolved. Trigger it again to repeat.</p>
	{/if}

	<DisintegrationEffect trigger={trigger} onComplete={() => {
		trigger = false;
		done = true;
	}}>
		<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel px-4 py-3 text-sm text-ink">
			A removable record
		</div>
	</DisintegrationEffect>
</div>