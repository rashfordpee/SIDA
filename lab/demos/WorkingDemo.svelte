<script lang="ts">
	import WorkingMark from '../candidates/loading/_shared/WorkingMark.svelte';
	import PropBar from '../candidates/_shared/PropBar.svelte';

	type Context = 'inline' | 'row' | 'mainframe';

	let size = $state('40');
	let context = $state<Context>('inline');

	const sizeOptions = [
		{ value: '24', label: '24' },
		{ value: '32', label: '32' },
		{ value: '40', label: '40' },
		{ value: '48', label: '48' },
		{ value: '56', label: '56' }
	];
	const contextOptions = [
		{ value: 'inline', label: 'Inline response' },
		{ value: 'row', label: 'Processing row' },
		{ value: 'mainframe', label: 'Mainframe' }
	];

	const markSize = $derived(Number(size));
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[4px] border border-line-subtle bg-panel px-4 py-2.5">
		<PropBar label="Size" options={sizeOptions} value={size} onchange={(v) => (size = v)} />
		<PropBar label="Context" options={contextOptions} value={context} onchange={(v) => (context = v as Context)} />
	</div>

	{#if context === 'inline'}
		<div class="flex w-full flex-col gap-2 rounded-[8px] border border-line-subtle bg-panel p-4">
			<div class="flex items-center gap-3">
				<WorkingMark size={markSize} label="Tinkering…" />
			</div>
			<div class="space-y-1.5 pl-1">
				<div class="h-2.5 w-5/6 rounded-[4px] bg-elevated"></div>
				<div class="h-2.5 w-2/3 rounded-[4px] bg-elevated"></div>
				<div class="h-2.5 w-1/2 rounded-[4px] bg-elevated"></div>
			</div>
		</div>
	{:else if context === 'row'}
		<div class="flex w-full items-center justify-between rounded-[4px] border border-line-subtle bg-canvas px-4 py-3">
			<div class="flex min-w-0 items-center gap-3">
				<WorkingMark size={markSize} label="Preparing your structured result…" />
			</div>
			<span class="shrink-0 text-xs text-ink-tertiary">00:12</span>
		</div>
	{:else}
		<div class="flex w-full flex-col items-center justify-center gap-4 rounded-[8px] border border-line-subtle bg-panel px-6 py-10 text-center">
			<WorkingMark size={markSize} label="Working on it" labelPosition="below" />
			<span class="max-w-xs text-sm text-ink-tertiary">This takes a moment — we’ll bring you the result here when it’s ready.</span>
		</div>
	{/if}

	<p class="text-xs text-ink-tertiary">
		YrkaWorking is for indeterminate processing only. Skeleton covers known content geometry; determinate progress covers
		measurable completion. Reduced motion is respected.
	</p>
</div>