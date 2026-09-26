<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	interface CarouselSlide {
		id: string;
	}

	interface Props {
		slides: CarouselSlide[];
		intervalMs?: number;
		aspect?: string;
		ariaLabel?: string;
		children: Snippet<[slide: CarouselSlide, index: number]>;
	}

	let {
		slides,
		intervalMs = 7000,
		aspect = 'aspect-[16/10]',
		ariaLabel = 'Carousel',
		children
	}: Props = $props();

	let index = $state(0);
	let paused = $state(false);
	let reduced = $state(false);
	let elapsedMs = $state(0);
	let fill = $state(0);
	let region: HTMLElement;

	/* ── drag state ── */
	let dragX = $state(0);
	let dragging = $state(false);
	let startX = $state(0);
	const DRAG_THRESHOLD = 50;

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});

	const currentFill = $derived(reduced ? 1 : fill);

	/* ── autoplay ── */
	$effect(() => {
		if (reduced || paused || slides.length < 2) return;
		elapsedMs = 0;
		fill = 0;
		let last = performance.now();
		let raf: number;
		const tick = (now: number) => {
			const dt = now - last;
			last = now;
			elapsedMs += dt;
			fill = Math.min(elapsedMs / intervalMs, 1);
			if (elapsedMs >= intervalMs) {
				go(index + 1);
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	function go(i: number) {
		if (slides.length === 0) return;
		index = ((i % slides.length) + slides.length) % slides.length;
		elapsedMs = 0;
		fill = 0;
	}

	/* ── keyboard ── */
	function onKeydown(e: KeyboardEvent) {
		if (!region?.contains(document.activeElement)) return;
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			go(index + 1);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			go(index - 1);
		}
	}

	function onFocusIn() {
		if (region?.contains(document.activeElement)) paused = true;
	}

	function onFocusOut(e: FocusEvent) {
		if (!region?.contains(e.relatedTarget as Node | null)) paused = false;
	}

	/* ── drag / swipe ── */
	function onPointerDown(e: PointerEvent) {
		if (slides.length < 2) return;
		startX = e.clientX;
		dragging = true;
		dragX = 0;
		paused = true;
		(e.target as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		dragX = e.clientX - startX;
	}

	function onPointerUp() {
		if (!dragging) return;
		dragging = false;
		if (dragX < -DRAG_THRESHOLD) go(index + 1);
		else if (dragX > DRAG_THRESHOLD) go(index - 1);
		dragX = 0;
		paused = false;
	}
</script>

<svelte:window onkeydown={onKeydown} onfocusin={onFocusIn} onfocusout={onFocusOut} />

<div
	bind:this={region}
	class="relative select-none"
	role="region"
	aria-roledescription="carousel"
	aria-label={ariaLabel}
	onmouseenter={() => (paused = true)}
	onmouseleave={() => (paused = false)}
>
	<!-- slide viewport -->
	<div
		class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel {aspect}"
		role="group"
		aria-roledescription="slide"
		aria-label="Slide {index + 1} of {slides.length}"
		onpointerdown={onPointerDown}
		onpointermove={onPointerMove}
		onpointerup={onPointerUp}
		onpointercancel={onPointerUp}
	>
		{#each slides as slide, i (slide.id)}
			<div
				aria-hidden={i !== index}
				class="absolute inset-0 transition-opacity duration-300 {i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}"
				style:transform={i === index && dragging ? `translateX(${dragX * 0.25}px)` : undefined}
				style:transition={i === index && dragging ? 'none' : undefined}
			>
				{@render children(slide, i)}
			</div>
		{/each}

		<!-- segmented progress bars: one per slide, stretching across the top -->
		{#if slides.length > 1}
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-x-0 top-0 z-20 flex gap-1 p-2"
			>
				{#each slides as slide, i (slide.id)}
					<div class="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-inverse/30">
						<div
							class="h-full rounded-full bg-accent"
							style:width={i < index ? '100%' : i === index ? `${Math.round(currentFill * 100)}%` : '0%'}
						></div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
