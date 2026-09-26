<script lang="ts">
	import YrkaWorking from '$lib/sida/components/YrkaWorking.svelte';

	interface Props {
		size: number;
		label?: string;
		labelPosition?: 'end' | 'below';
		gap?: 'tight' | 'normal' | 'wide';
		class?: string;
	}

	let { size, label = '', labelPosition = 'end', gap = 'normal', class: klass = '' }: Props = $props();

	const gaps = { tight: 'gap-2', normal: 'gap-3', wide: 'gap-4' };
</script>

<div class="inline-flex max-w-full items-center {labelPosition === 'below' ? 'flex-col' : ''} {gaps[gap]} {klass}" aria-hidden={label ? undefined : 'true'} role={label ? 'status' : undefined}>
		<span class="inline-block shrink-0" style="width: {size}px; height: {size}px">
			<YrkaWorking class="size-full" />
		</span>
	{#if label}
		<span class="min-w-0 text-sm text-ink-tertiary">{label}</span>
	{/if}
</div>