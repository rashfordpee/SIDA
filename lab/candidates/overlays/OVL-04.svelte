<script lang="ts">
	import { Info } from 'lucide-svelte';
	import LabTooltip from './_shared/LabTooltip.svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let open = $state(false);
	let trigger = $state<HTMLButtonElement>();
	let tipEl = $state<HTMLDivElement>();

	function toggle() {
		open = !open;
	}
	function close() {
		open = false;
		trigger?.focus();
	}

	$effect(() => {
		if (!open) return;
		function onClick(e: MouseEvent) {
			if (!tipEl?.contains(e.target as Node) && !trigger?.contains(e.target as Node)) open = false;
		}
		window.addEventListener('mousedown', onClick);
		return () => window.removeEventListener('mousedown', onClick);
	});

	const placements: Array<{ id: string; placement: 'top' | 'right' | 'bottom' | 'left'; label: string; text: string }> = [
		{ id: 'top', placement: 'top', label: 'Top', text: 'Tooltip — appears above the trigger' },
		{ id: 'right', placement: 'right', label: 'Right', text: 'Tooltip — appears beside the trigger' },
		{ id: 'bottom', placement: 'bottom', label: 'Bottom', text: 'Tooltip — appears below the trigger' },
		{ id: 'left', placement: 'left', label: 'Left', text: 'Tooltip — appears beside the trigger' }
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
					<LabTooltip placement={p.placement} label={p.text}>
						<button type="button" class={triggerClass}>
							{p.label}
						</button>
					</LabTooltip>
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
				<LabTooltip placement="left" label="Flush left — flips right instead of spilling past the edge">
					<button type="button" class={triggerClass}>Left edge</button>
				</LabTooltip>
				<LabTooltip placement="right" label="Flush right — flips left instead of spilling past the edge">
					<button type="button" class={triggerClass}>Right edge</button>
				</LabTooltip>
			</div>
			<div class="mt-16 flex justify-center">
				<LabTooltip placement="bottom" label="Near the bottom — flips up instead of spilling past the edge">
					<button type="button" class={triggerClass}>Bottom edge</button>
				</LabTooltip>
			</div>
		</div>
	</div>

	<!-- toggletip: click to open, Escape / click-away to close -->
	<div class="flex flex-col items-center gap-3">
		<p class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Toggletip — a distinct pattern, stays open until dismissed</p>
		<div class="relative inline-flex">
			<button
				type="button"
				bind:this={trigger}
				aria-expanded={open}
				aria-label="Toggle help"
				onclick={toggle}
				onkeydown={(e) => {
					if (e.key === 'Escape') close();
				}}
				class="inline-flex size-11 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<Info class="size-4" aria-hidden="true" />
			</button>
			{#if open}
				<div
					bind:this={tipEl}
					class="absolute bottom-full left-0 z-40 mb-2 max-w-[17rem] rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas p-3 shadow-md"
				>
					<p class="text-sm font-semibold text-ink">More about this field</p>
					<p class="mt-1 text-sm leading-relaxed text-ink-secondary">
						A toggletip: opens on click, stays open until dismissed, and supports Escape to close.
					</p>
				</div>
			{/if}
		</div>
	</div>
</div>