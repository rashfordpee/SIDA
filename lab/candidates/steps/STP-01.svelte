<script lang="ts">
	import PropBar from '../_shared/PropBar.svelte';

	interface Step {
		label: string;
	}

	interface Props {
		steps?: Step[];
		current?: number;
		class?: string;
	}

	let {
		steps,
		current = $bindable(1),
		class: klass = ''
	}: Props = $props();

	// Audition specimen mode: with no `steps` prop, show a demo wizard whose
	// step can be cycled to audition the fill and the "Complete" final state.
	const specimen = $derived(!steps || steps.length === 0);

	const demoSteps: Step[] = [
		{ label: 'Personal details' },
		{ label: 'Contact information' },
		{ label: 'NUGA participation information' },
		{ label: 'Public bio' }
	];
	const demoSteps3: Step[] = demoSteps.slice(0, 3);
	const demoSteps10: Step[] = Array.from({ length: 10 }, (_, i) => ({ label: `Section ${i + 1}` }));

	let demoIdx = $state(1);
	let demoCount = $state<'3' | '4' | '10'>('4');

	const countOptions = [
		{ value: '3', label: '3 steps' },
		{ value: '4', label: '4 steps' },
		{ value: '10', label: '10 steps' }
	];

	const activeDemo = $derived(demoCount === '3' ? demoSteps3 : demoCount === '10' ? demoSteps10 : demoSteps);

	const effective = $derived(specimen ? activeDemo : steps!);
	const total = $derived(effective.length);
	const idx = $derived(specimen ? demoIdx : current);
	const label = $derived(effective[idx - 1]?.label ?? '');
	const done = $derived(idx >= total);
	const pct = $derived(total ? Math.round((idx / total) * 100) : 0);

	function go(i: number) {
		const next = Math.max(1, Math.min(total, i));
		if (specimen) demoIdx = next;
		else current = next;
	}

	function setCount(v: string) {
		demoCount = v as '3' | '4' | '10';
		demoIdx = 1;
	}

	const controlBtn =
		'inline-flex min-h-9 items-center rounded-[4px] border border-line-default bg-canvas px-3 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="flex w-full flex-col gap-5 {klass}">
	<div class="w-full">
		<div class="flex items-baseline justify-between gap-3">
			<p class="min-w-0 flex-1 text-sm font-semibold text-ink">Step {idx}: {label}</p>
			{#if done}
				<span class="shrink-0 text-xs font-medium text-success">Complete</span>
			{/if}
		</div>
		<div
			class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-elevated"
			role="progressbar"
			aria-valuenow={pct}
			aria-valuemin="0"
			aria-valuemax="100"
			aria-label="Step progress"
		>
			<div
				class="h-full rounded-full bg-accent transition-[width] duration-300 ease-standard"
				style="width: {pct}%"
			></div>
		</div>
	</div>

	{#if specimen}
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Step control">
			<button type="button" onclick={() => go(idx - 1)} disabled={idx === 1} class={controlBtn}>
				Previous
			</button>
			<span class="px-2 text-xs tabular-nums text-ink-tertiary">Step {idx} of {total} · {pct}%</span>
			<button type="button" onclick={() => go(idx + 1)} disabled={done} class={controlBtn}>
				Next
			</button>
			<PropBar label="Steps" options={countOptions} value={demoCount} onchange={setCount} />
		</div>
	{/if}
</div>
