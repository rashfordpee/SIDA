<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LabStageSpec, LabViewport } from '../foundation/types';

	interface Props {
		spec: LabStageSpec;
		viewport: LabViewport;
		compare: boolean;
		children: Snippet;
	}

	let { spec, viewport, compare, children }: Props = $props();

	const widthPx: Record<LabViewport, number | null> = {
		'320': 320,
		'375': 375,
		'768': 768,
		desktop: null,
		fluid: null
	};

	const compareViewports: Array<{ id: LabViewport; label: string }> = [
		{ id: '320', label: 'Compact · 320' },
		{ id: '375', label: 'Mobile · 375' },
		{ id: '768', label: 'Tablet · 768' },
		{ id: 'desktop', label: 'Desktop' }
	];

	/** the width the specimen gets: the viewport unless the family's anatomy is narrower */
	function frameWidth(v: LabViewport): number | null {
		const base = widthPx[v];
		if (!spec.maxWidth) return base;
		return base === null ? spec.maxWidth : Math.min(base, spec.maxWidth);
	}

	const minHeight = $derived(spec.minHeight ?? 220);
	const pad = $derived(spec.pad ?? 16);
	const boxStyle = $derived(spec.height ? `height: ${spec.height}px` : `min-height: ${minHeight}px`);
	const align = $derived(
		spec.kind === 'table'
			? 'items-start justify-start'
			: spec.centered
				? 'items-center justify-center'
				: 'items-start justify-center'
	);
</script>

{#if compare}
	<div class="flex w-full flex-col gap-4">
		{#each compareViewports as v (v.id)}
			<div class="flex flex-col gap-1.5">
				<p class="text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">{v.label}</p>
				<div class="overflow-x-auto rounded-[4px] border border-line-subtle bg-panel/60">
<div class="flex {align} overflow-x-auto" style="{boxStyle}; padding: {pad}px">
					<div class="@container w-full" style:max-width={frameWidth(v.id) ? `${frameWidth(v.id)}px` : undefined}>
						{@render children()}
					</div>
				</div>
				</div>
			</div>
		{/each}
	</div>
{:else if spec.kind === 'phone'}
	<div class="flex justify-center overflow-x-auto">
		<div class="w-[375px] max-w-full overflow-hidden rounded-[20px] border border-line-strong bg-canvas shadow-sm">
			<div class="flex items-center justify-center border-b border-line-subtle py-1.5 text-[11px] font-medium text-ink-tertiary">
				Phone · 375px
			</div>
			<div class="@container relative flex items-start justify-center overflow-hidden bg-panel" style="{boxStyle}; padding: {pad}px">
				{@render children()}
			</div>
		</div>
	</div>
{:else}
	<div class="flex {align} overflow-x-auto" style="padding: {pad}px">
		<div class="@container w-full" style:max-width={frameWidth(viewport) ? `${frameWidth(viewport)}px` : undefined}>
			<div style="{boxStyle}" class="flex flex-col">
				{@render children()}
			</div>
		</div>
	</div>
{/if}