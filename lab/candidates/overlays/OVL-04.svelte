<script lang="ts">
	import { Info } from '@lucide/svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import LabToggletip from './_shared/LabToggletip.svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	const placements: Array<{ id: string; direction: 'top' | 'right' | 'bottom' | 'left'; label: string; text: string }> = [
		{ id: 'top', direction: 'top', label: 'Top', text: 'Tooltip — appears above the trigger' },
		{ id: 'right', direction: 'right', label: 'Right', text: 'Tooltip — appears beside the trigger' },
		{ id: 'bottom', direction: 'bottom', label: 'Bottom', text: 'Tooltip — appears below the trigger' },
		{ id: 'left', direction: 'left', label: 'Left', text: 'Tooltip — appears beside the trigger' }
	];

	const triggerClass =
		'inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[4px] border border-line-default bg-canvas px-4 text-sm font-medium text-ink transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)';
</script>

<div class="flex w-full flex-col items-center gap-8 {klass}">
	<div>
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Tooltip — one component, four placements</p>
		<div class="grid w-full grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2">
			{#each placements as p (p.id)}
				<div class="flex justify-center">
					<Tooltip direction={p.direction} content={p.text}>
						<button type="button" class={triggerClass}>
							{p.label}
						</button>
					</Tooltip>
				</div>
			{/each}
		</div>
	</div>

	<!-- edge flip: triggers flush to a bordered box — the bubble flips
	     inward instead of spilling past the edge (watch for scrollbars) -->
	<div class="w-full">
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
			Edge flip — no spill past container edges
		</p>
		<div class="overflow-auto rounded-[4px] border border-line-subtle p-4">
			<div class="flex items-center justify-between gap-4">
				<Tooltip direction="left" content="Flush left — flips right instead of spilling past the edge">
					<button type="button" class={triggerClass}>Left edge</button>
				</Tooltip>
				<Tooltip direction="right" content="Flush right — flips left instead of spilling past the edge">
					<button type="button" class={triggerClass}>Right edge</button>
				</Tooltip>
			</div>
			<div class="mt-16 flex justify-center">
				<Tooltip direction="bottom" content="Near the bottom — flips up instead of spilling past the edge">
					<button type="button" class={triggerClass}>Bottom edge</button>
				</Tooltip>
			</div>
		</div>
	</div>

	<!-- tooltip vs toggletip, side by side: hover triggers the tooltip,
	     tap toggles the toggletip (touch answer — Tooltip hides on touch) -->
	<div class="flex flex-col items-center gap-3">
		<p class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
			Tooltip (hover) vs toggletip (tap) — distinct patterns, distinct dismissal
		</p>
		<div class="flex items-center gap-8">
			<Tooltip content="Hover or keyboard focus reveals this hint">
				<button
					type="button"
					aria-label="Show hint on hover"
					class="inline-flex size-11 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
				>
					<Info class="size-4" aria-hidden="true" />
				</button>
			</Tooltip>
			<LabToggletip
				title="More about this field"
				body="A toggletip: opens on tap, stays open until dismissed, and supports Escape to close."
				label="Toggle help"
			>
				<Info class="size-4" aria-hidden="true" />
			</LabToggletip>
		</div>
	</div>
</div>