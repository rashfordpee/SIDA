<script lang="ts">
	import { ZoomIn, ZoomOut } from '@lucide/svelte';
	import Button from './Button.svelte';
	import Dialog from './Dialog.svelte';
	import IconButton from './IconButton.svelte';
	import Slider from './Slider.svelte';

	export type ImageEditorPreset = 'avatar' | 'banner' | 'free';

	interface Props {
		/** visibility — closing returns via oncancel/onconfirm/onclose */
		open?: boolean;
		/** object URL of the picked file (source of truth for the canvas) */
		source: string;
		/** crop frame: avatar (1:1), banner (3:1), free (source aspect) */
		preset?: ImageEditorPreset;
		/** original file MIME — PNG stays PNG, everything else becomes JPEG */
		fileType?: string;
		/** title override for the dialog */
		title?: string;
		/** Fired with { blob, url } on confirm */
		onconfirm: (result: { blob: Blob; url: string }) => void;
		/** Fired on cancel */
		oncancel?: () => void;
	}

	let {
		open = $bindable(true),
		source,
		preset = 'free',
		fileType = 'image/jpeg',
		title = 'Adjust image',
		onconfirm,
		oncancel
	}: Props = $props();

	const OUTPUT = {
		avatar: { w: 512, h: 512 },
		banner: { w: 1200, h: 400 },
		free: { w: 1600, h: 1600 }
	} as const;

	let canvasEl = $state<HTMLCanvasElement>();
	let img = $state<HTMLImageElement | null>(null);
	let loaded = $state(false);
	let confirming = $state(false);
	/** set once a confirm/cancel path owns the close, so Dialog's onclose stays quiet */
	let settled = $state(false);

	/** zoom multiplier over the cover fit (1 = whole image visible) */
	let scale = $state(1);
	/** pan offset in output pixels */
	let ox = $state(0);
	let oy = $state(0);

	const outW = $derived(
		preset === 'free' && img ? Math.min(1600, img.naturalWidth) : OUTPUT[preset].w
	);
	const outH = $derived.by(() => {
		if (preset === 'avatar') return 512;
		if (preset === 'banner') return 400;
		if (!img || img.naturalWidth === 0) return 900;
		return Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * outW));
	});
	const frameAspect = $derived(`${outW} / ${outH}`);

	// Load the source image (client-side only; the editor never mounts on the server).
	$effect(() => {
		if (typeof window === 'undefined') return;
		loaded = false;
		scale = 1;
		ox = 0;
		oy = 0;
		const el = new Image();
		el.onload = () => {
			img = el;
			loaded = true;
		};
		el.src = source;
		return () => {
			el.onload = null;
			img = null;
		};
	});

	function clampPan() {
		if (!img || !canvasEl) return;
		const base = Math.max(outW / img.naturalWidth, outH / img.naturalHeight);
		const dw = img.naturalWidth * base * scale;
		const dh = img.naturalHeight * base * scale;
		ox = Math.max(-(dw - outW) / 2, Math.min((dw - outW) / 2, ox));
		oy = Math.max(-(dh - outH) / 2, Math.min((dh - outH) / 2, oy));
	}

	function draw() {
		const canvas = canvasEl;
		if (!canvas || !img) return;
		clampPan();
		canvas.width = outW;
		canvas.height = outH;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		const base = Math.max(outW / img.naturalWidth, outH / img.naturalHeight);
		const dw = img.naturalWidth * base * scale;
		const dh = img.naturalHeight * base * scale;
		ctx.clearRect(0, 0, outW, outH);
		ctx.drawImage(img, (outW - dw) / 2 + ox, (outH - dh) / 2 + oy, dw, dh);
	}

	// Redraw whenever the frame, zoom or pan changes.
	$effect(() => {
		if (loaded) draw();
	});

	function reset() {
		scale = 1;
		ox = 0;
		oy = 0;
	}

	function nudge(dx: number, dy: number) {
		ox += dx;
		oy += dy;
		draw();
	}

	// Pointer pan + two-finger pinch (Pointer Events unify mouse/touch/pen).
	const pointers = new Map<number, { x: number; y: number }>();
	let lastPinch = 0;

	function canvasPos(e: PointerEvent): { x: number; y: number } {
		const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
		return {
			x: ((e.clientX - rect.left) / rect.width) * outW,
			y: ((e.clientY - rect.top) / rect.height) * outH
		};
	}

	function onPointerDown(e: PointerEvent) {
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		pointers.set(e.pointerId, canvasPos(e));
		if (pointers.size === 2) {
			const [a, b] = [...pointers.values()];
			lastPinch = Math.hypot(a.x - b.x, a.y - b.y);
		}
	}

	function onPointerMove(e: PointerEvent) {
		if (!pointers.has(e.pointerId)) return;
		const prev = pointers.get(e.pointerId)!;
		const next = canvasPos(e);
		pointers.set(e.pointerId, next);
		if (pointers.size === 1) {
			ox += next.x - prev.x;
			oy += next.y - prev.y;
			draw();
		} else if (pointers.size === 2) {
			const [a, b] = [...pointers.values()];
			const dist = Math.hypot(a.x - b.x, a.y - b.y);
			if (lastPinch > 0 && dist > 0) {
				scale = Math.max(1, Math.min(4, scale * (dist / lastPinch)));
			}
			lastPinch = dist;
			draw();
		}
	}

	function onPointerUp(e: PointerEvent) {
		pointers.delete(e.pointerId);
		lastPinch = 0;
	}

	function onKeydown(e: KeyboardEvent) {
		const step = e.shiftKey ? 40 : 12;
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			nudge(step, 0);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			nudge(-step, 0);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			nudge(0, step);
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			nudge(0, -step);
		}
	}

	function cancel() {
		settled = true;
		open = false;
		oncancel?.();
	}

	function confirm() {
		const canvas = canvasEl;
		if (!canvas || confirming) return;
		draw();
		confirming = true;
		const mime = fileType === 'image/png' ? 'image/png' : 'image/jpeg';
		canvas.toBlob(
			(blob) => {
				confirming = false;
				if (!blob) return;
				settled = true;
				open = false;
				onconfirm({ blob, url: URL.createObjectURL(blob) });
			},
			mime,
			0.92
		);
	}

	/** Dialog chrome (X / Escape) maps to cancel — quiet when confirm/cancel already ran. */
	function onDialogClose() {
		if (settled) {
			settled = false;
			return;
		}
		oncancel?.();
	}
</script>

<Dialog bind:open {title} width="lg" dismissOnOverlayTap={false} onclose={onDialogClose}>
	<p class="text-xs text-ink-tertiary">
		Drag to reposition · Double-click to reset · Arrow keys nudge when the preview is focused
	</p>

	<div class="relative mt-4 overflow-hidden rounded-[var(--sida-radius-xs)] bg-elevated">
		<canvas
			bind:this={canvasEl}
			class="block w-full touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			style:aspect-ratio={frameAspect}
			tabindex="0"
			aria-label="Image preview. Drag to reposition, use arrow keys to nudge."
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointercancel={onPointerUp}
			ondblclick={reset}
			onkeydown={onKeydown}
		></canvas>
		{#if preset === 'avatar'}
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 rounded-full border-2 border-white/80"
			></div>
		{/if}
		{#if !loaded}
			<div class="absolute inset-0 animate-pulse bg-elevated" aria-hidden="true"></div>
		{/if}
	</div>

	<div class="mt-4 flex items-center gap-2">
		<IconButton
			label="Zoom out"
			variant="default"
			size="small"
			disabled={scale <= 1}
			onclick={() => (scale = Math.max(1, scale - 0.25))}
		>
			<ZoomOut size={16} aria-hidden="true" />
		</IconButton>
		<Slider label="Zoom" min={1} max={4} step={0.05} bind:value={scale} class="min-w-0 flex-1" />
		<IconButton
			label="Zoom in"
			variant="default"
			size="small"
			disabled={scale >= 4}
			onclick={() => (scale = Math.min(4, scale + 0.25))}
		>
			<ZoomIn size={16} aria-hidden="true" />
		</IconButton>
	</div>

	{#snippet actions()}
		<Button variant="secondary" onclick={cancel}>Cancel</Button>
		<Button variant="primary" onclick={confirm} disabled={!loaded || confirming}>
			{confirming ? 'Saving…' : 'Use image'}
		</Button>
	{/snippet}
</Dialog>
