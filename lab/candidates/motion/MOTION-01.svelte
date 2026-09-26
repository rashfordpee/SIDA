<script lang="ts">
	import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
	import PropBar from '../_shared/PropBar.svelte';

	let phase = $state<'idle' | 'deleting' | 'removed'>('idle');
	let intensity = $state<'subtle' | 'medium' | 'strong'>('medium');
	let duration = $state(600);
	let forceReduced = $state(false);

	function trigger() {
		if (phase === 'idle') phase = 'deleting';
	}
	function onComplete() {
		phase = 'removed';
	}
	function restore() {
		phase = 'idle';
	}

	const intensityOptions = [
		{ value: 'subtle', label: 'Subtle' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'strong', label: 'Strong' }
	];

	const durationOptions = [
		{ value: '450', label: '450ms' },
		{ value: '600', label: '600ms' },
		{ value: '750', label: '750ms' }
	];

	const ctrlBtn =
		'inline-flex min-h-9 items-center rounded-[4px] border border-line-default bg-canvas px-3 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-wrap items-center gap-3">
		<button type="button" onclick={trigger} disabled={phase !== 'idle'} class={ctrlBtn}>Trigger delete</button>
		<PropBar label="Intensity" options={intensityOptions} value={intensity} onchange={(v) => (intensity = v as 'subtle' | 'medium' | 'strong')} />
		<PropBar label="Duration" options={durationOptions} value={String(duration)} onchange={(v) => (duration = Number(v))} />
	</div>

	<label class="flex w-fit items-center gap-2 text-xs font-medium text-ink-secondary">
		<input type="checkbox" bind:checked={forceReduced} class="size-4 accent-[var(--sida-product-accent)]" />
		Simulate reduced motion
	</label>

	<div class="rounded-[8px] border border-line-subtle bg-panel p-4">
		{#if phase === 'removed'}
			<div class="flex flex-col items-center gap-3 py-10 text-center">
				<p class="text-sm text-ink-tertiary">Item removed.</p>
				<button type="button" onclick={restore} class={ctrlBtn}>Restore item</button>
			</div>
		{:else}
			<DisintegrationEffect
				trigger={phase === 'deleting'}
				{duration}
				{intensity}
				reducedMotion={forceReduced}
				{onComplete}
			>
				<div class="flex items-center gap-3 rounded-[8px] border border-line-subtle bg-canvas px-4 py-3 shadow-sm">
					<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-sm font-bold text-accent-text">LS</span>
					<div class="min-w-0 flex-1">
						<p class="truncate text-sm font-medium text-ink">Lagos Industrial Suppliers</p>
						<p class="truncate text-xs text-ink-tertiary">Zenith · ••• 8241</p>
					</div>
					<span class="rounded-[4px] bg-success-subtle px-2 py-0.5 text-xs font-medium text-success">Active</span>
				</div>
			</DisintegrationEffect>
		{/if}
	</div>
</div>
