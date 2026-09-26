<script lang="ts">
	import CelebrationBurst from '$lib/sida/components/CelebrationBurst.svelte';
	import { formatMemberDuration } from '$lib/sida/components/motion/engine';
	import PropBar from '../_shared/PropBar.svelte';

	let avatar = $state<HTMLDivElement>();
	let trigger = $state(false);
	let delay = $state(500);
	let duration = $state(2200);
	let intensity = $state<'subtle' | 'medium' | 'strong'>('subtle');
	let forceReduced = $state(false);
	let mode = $state<'burst' | 'anniversary'>('anniversary');

	const memberSince = new Date(2024, 6, 21);
	const memberFor = formatMemberDuration(memberSince, new Date(2026, 7, 26));

	function fire() {
		trigger = false;
		requestAnimationFrame(() => (trigger = true));
	}
	function onComplete() {
		trigger = false;
	}

	const modeOptions = [
		{ value: 'burst', label: 'Burst' },
		{ value: 'anniversary', label: 'Anniversary' }
	];
	const intensityOptions = [
		{ value: 'subtle', label: 'Subtle' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'strong', label: 'Strong' }
	];
	const delayOptions = [
		{ value: '0', label: '0ms' },
		{ value: '500', label: '500ms' },
		{ value: '1000', label: '1000ms' }
	];
	const durationOptions = [
		{ value: '1800', label: '1800ms' },
		{ value: '2200', label: '2200ms' },
		{ value: '2500', label: '2500ms' }
	];

	const ctrlBtn =
		'inline-flex min-h-9 items-center rounded-[4px] border border-line-default bg-canvas px-3 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-wrap items-center gap-3">
		<button type="button" onclick={fire} class={ctrlBtn}>
			{mode === 'anniversary' ? 'Trigger anniversary' : 'Trigger celebration'}
		</button>
		<PropBar label="Mode" options={modeOptions} value={mode} onchange={(v) => (mode = v as 'burst' | 'anniversary')} />
		<PropBar label="Intensity" options={intensityOptions} value={intensity} onchange={(v) => (intensity = v as 'subtle' | 'medium' | 'strong')} />
		<PropBar label="Delay" options={delayOptions} value={String(delay)} onchange={(v) => (delay = Number(v))} />
		<PropBar label="Duration" options={durationOptions} value={String(duration)} onchange={(v) => (duration = Number(v))} />
	</div>

	<label class="flex w-fit items-center gap-2 text-xs font-medium text-ink-secondary">
		<input type="checkbox" bind:checked={forceReduced} class="size-4 accent-[var(--sida-product-accent)]" />
		Simulate reduced motion
	</label>

	<div class="flex flex-col items-center gap-3 rounded-[8px] border border-line-subtle bg-panel p-8">
		<div class="flex flex-col items-center gap-2">
			<div
				bind:this={avatar}
				class="flex size-16 items-center justify-center rounded-full bg-accent-subtle text-xl font-bold text-accent-text"
			>
				AE
			</div>
			<p class="text-sm font-semibold text-ink">Amaka Eze</p>
			<p class="text-xs text-ink-tertiary">
				{mode === 'anniversary' ? `Member for ${memberFor}` : 'Member since 2026'}
			</p>
		</div>
	</div>

	<CelebrationBurst
		target={avatar}
		{trigger}
		{delay}
		{duration}
		{intensity}
		reducedMotion={forceReduced}
		anniversary={mode === 'anniversary'}
		name="Amaka Eze"
		memberFor={memberFor}
		{onComplete}
	/>
</div>
