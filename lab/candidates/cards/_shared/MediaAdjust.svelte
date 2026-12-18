<script lang="ts">
	import { RotateCcw } from '@lucide/svelte';

	interface Props {
		image: string;
		alt?: string;
		focusX?: number;
		focusY?: number;
		zoom?: number;
		class?: string;
	}

	let {
		image,
		alt = '',
		focusX = $bindable(50),
		focusY = $bindable(50),
		zoom = $bindable(1),
		class: klass = ''
	}: Props = $props();

	const size = $derived(Math.max(20, 100 / Math.max(1, zoom)));
	const leftPct = $derived(Math.max(0, Math.min(100 - size, focusX - size / 2)));
	const topPct = $derived(Math.max(0, Math.min(100 - size, focusY - size / 2)));

	let thumb = $state<HTMLDivElement>();

	function onPointerDown(e: PointerEvent) {
		e.preventDefault();
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		move(e);
	}
	function onPointerMove(e: PointerEvent) {
		if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) move(e);
	}
	function move(e: PointerEvent) {
		const box = thumb?.getBoundingClientRect();
		if (!box || box.width === 0) return;
		const relX = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
		const relY = Math.max(0, Math.min(1, (e.clientY - box.top) / box.height));
		focusX = Math.round(relX * 100);
		focusY = Math.round(relY * 100);
	}

	const slider = (label: string) => `text-xs font-semibold text-ink-tertiary`;
	const rangeClass =
		'h-1.5 w-full cursor-pointer appearance-none rounded-full bg-elevated accent-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-50';
</script>

<div class="w-full {klass}">
	<div
		bind:this={thumb}
		class="relative w-full cursor-crosshair touch-none select-none overflow-hidden rounded-[4px] border border-line-subtle bg-panel"
		style="aspect-ratio: 16 / 9"
	>
		<img src={image} alt={alt} class="h-full w-full object-contain" draggable="false" />
		<div
			role="slider"
			aria-label="Visible crop region"
			aria-valuemin="0"
			aria-valuemax="100"
			aria-valuenow={Math.round(focusX)}
			tabindex="0"
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={(e) => (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)}
			onkeydown={(e) => {
				if (e.key === 'ArrowLeft') focusX = Math.max(0, focusX - 2);
				else if (e.key === 'ArrowRight') focusX = Math.min(100, focusX + 2);
				else if (e.key === 'ArrowUp') focusY = Math.max(0, focusY - 2);
				else if (e.key === 'ArrowDown') focusY = Math.min(100, focusY + 2);
			}}
			class="absolute cursor-grab touch-none rounded-[4px] border-2 border-white bg-white/20 shadow-sm active:cursor-grabbing"
			style="left: {leftPct}%; top: {topPct}%; width: {size}%; height: {size}%"
		></div>
	</div>

	<div class="mt-3 grid grid-cols-3 items-center gap-x-4 gap-y-3">
		<label class="flex flex-col gap-1">
			<span class={slider('x')}>Focus X</span>
			<input type="range" min="0" max="100" step="1" bind:value={focusX} class={rangeClass} />
		</label>
		<label class="flex flex-col gap-1">
			<span class={slider('y')}>Focus Y</span>
			<input type="range" min="0" max="100" step="1" bind:value={focusY} class={rangeClass} />
		</label>
		<label class="flex flex-col gap-1">
			<span class={slider('z')}>Zoom</span>
			<input type="range" min="1" max="3" step="0.05" bind:value={zoom} class={rangeClass} />
		</label>
	</div>

	<div class="mt-2 flex items-center justify-between gap-3">
		<p class="text-xs leading-relaxed text-ink-tertiary">
			Drag the rectangle on the preview to choose what part of the image is visible inside the frame.
		</p>
		<button
			type="button"
			onclick={() => {
				focusX = 50;
				focusY = 50;
				zoom = 1;
			}}
			class="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-xs font-semibold text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<RotateCcw class="size-3.5" aria-hidden="true" />
			Reset
		</button>
	</div>
</div>