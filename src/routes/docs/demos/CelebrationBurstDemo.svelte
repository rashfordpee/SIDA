<script lang="ts">
	import CelebrationBurst from '$lib/sida/components/CelebrationBurst.svelte';

	let target = $state<HTMLButtonElement>();
	let burst = $state(false);

	function fire() {
		burst = true;
	}
</script>

<div class="flex min-h-[220px] flex-col items-center justify-center gap-3">
	<button
		type="button"
		bind:this={target}
		onclick={fire}
		class="inline-flex min-h-11 items-center rounded-[var(--sida-radius-sm)] bg-accent px-4 text-sm font-medium text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
	>
		Celebrate
	</button>
	<p class="text-xs text-ink-tertiary">Particles burst from the button and clear on their own.</p>
</div>

<CelebrationBurst {target} trigger={burst} particleCount="medium" onComplete={() => (burst = false)} />