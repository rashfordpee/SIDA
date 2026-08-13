<script lang="ts">
	import { Check } from 'lucide-svelte';

	interface Step {
		label: string;
	}

	interface Props {
		steps: Step[];
		current: number;
		class?: string;
	}

	let {
		steps,
		current, // zero-based index of active step label ("current step")
		class: klass = ''
	}: Props = $props();

	let currentId = crypto.randomUUID();
</script>

<div role="list" class="flex items-center gap-2 {klass}">
	{#each steps as step, i (i)}
		{#if i > 0}
			<div aria-hidden="true" class="h-px flex-1 min-w-4 {i <= current ? 'bg-accent' : 'bg-line-default'} transition-colors"></div>
		{/if}

		<div role="listitem" class="flex items-center gap-2">
			<span
				class="flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors {
					i < current ? 'bg-success text-white' :
					i === current ? 'bg-accent text-accent-contrast ring-2 ring-accent-subtle' :
					'border border-line-default text-ink-tertiary'
				}"
				aria-current={i === current ? 'step' : undefined}
			>
				{#if i < current}
					<Check size={14} />
				{:else}
					{i + 1}
				{/if}
			</span>
			<span class="hidden text-xs font-medium sm:inline {i === current ? 'text-ink' : 'text-ink-tertiary'}">{step.label}</span>
		</div>
	{/each}
</div>