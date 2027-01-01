<script module>
	export interface CarouselSlide {
		id: string;
	}
</script>

<script lang="ts" generics="T extends CarouselSlide">
	import { onMount, type Snippet } from 'svelte';
	import { Pause, Play } from '@lucide/svelte';
	import IconButton from './IconButton.svelte';

	interface Props {
		/** peer visuals to rotate (three to six); position reads from the top bars */
		slides: T[];
		/** autoplay interval in milliseconds */
		intervalMs?: number;
		/** frame shape */
		aspect?: string;
		/** accessible name for the carousel region */
		ariaLabel?: string;
		/** current slide (bindable so hosts can sync adjacent content) */
		index?: number;
		/** slide content; the frame positions it absolutely */
		children: Snippet<[slide: T, index: number]>;
		/** Extra classes on the wrapper */
		class?: string;
	}

	let {
		slides,
		intervalMs = 7000,
		aspect = 'aspect-[16/10]',
		ariaLabel = 'Carousel',
		index = $bindable(0),
		children,
		class: klass = ''
	}: Props = $props();

	let hoverCapable = $state(false);
	let reduced = $state(false);
	let hoverPaused = $state(false);
	let focusPaused = $state(false);
	let dragging = $state(false);
	let holdPaused = $state(false);
	let manualPaused = $state(false);
	let documentHidden = $state(false);
	let activeMedia = $state<'image' | 'video' | 'iframe'>('image');
	let videoPlaying = $state(false);
	let elapsedMs = $state(0);
	let fill = $state(0);
	let timerRestart = $state(0);
	let region = $state<HTMLElement>();

	/* ── pointer / drag state ── */
	let dragX = $state(0);
	let startX = 0;
	let pointerActive = false;
	let pointerId: number | null = null;
	let suppressClickUntil = 0;
	let holdTimer: ReturnType<typeof setTimeout> | null = null;
	let holdTriggered = false;
	const DRAG_THRESHOLD = 50;
	const MOVE_THRESHOLD = 4;
	const HOLD_DELAY = 270;

	onMount(() => {
		const hoverMq = window.matchMedia('(hover: hover)');
		hoverCapable = hoverMq.matches;
		const onHoverChange = () => (hoverCapable = hoverMq.matches);
		hoverMq.addEventListener('change', onHoverChange);

		const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reduced = reducedMq.matches;
		const onReducedChange = () => (reduced = reducedMq.matches);
		reducedMq.addEventListener('change', onReducedChange);

		documentHidden = document.hidden;
		const onVisibility = () => (documentHidden = document.hidden);
		document.addEventListener('visibilitychange', onVisibility);

		return () => {
			hoverMq.removeEventListener('change', onHoverChange);
			reducedMq.removeEventListener('change', onReducedChange);
			document.removeEventListener('visibilitychange', onVisibility);
			if (holdTimer !== null) clearTimeout(holdTimer);
		};
	});

	const autoplayAvailable = $derived(!reduced && slides.length > 1);
	const mediaBlocked = $derived(
		activeMedia === 'iframe' || (activeMedia === 'video' && videoPlaying)
	);
	const autoplayRunning = $derived(
		autoplayAvailable &&
			!manualPaused &&
			!hoverPaused &&
			!focusPaused &&
			!dragging &&
			!holdPaused &&
			!mediaBlocked &&
			!documentHidden
	);
	const currentFill = $derived(reduced ? 1 : fill);

	/* ── active slide media detection ── */
	$effect(() => {
		if (!region) return;
		if (slides.length === 0) {
			activeMedia = 'image';
			videoPlaying = false;
			return;
		}
		const activeSlide = region.querySelector<HTMLElement>(`[data-carousel-slide="${index}"]`);
		const video = activeSlide?.querySelector('video') ?? null;
		const iframe = activeSlide?.querySelector('iframe') ?? null;
		activeMedia = iframe ? 'iframe' : video ? 'video' : 'image';
		videoPlaying = video ? !video.paused && !video.ended : false;
		if (!video) return;

		const onPlay = () => (videoPlaying = true);
		const onPause = () => (videoPlaying = false);
		const onEnded = () => (videoPlaying = false);
		video.addEventListener('play', onPlay);
		video.addEventListener('pause', onPause);
		video.addEventListener('ended', onEnded);
		return () => {
			video.removeEventListener('play', onPlay);
			video.removeEventListener('pause', onPause);
			video.removeEventListener('ended', onEnded);
		};
	});

	/* ── autoplay ── */
	$effect(() => {
		void timerRestart;
		const running = autoplayRunning;
		const interval = intervalMs;
		if (!running) return;
		elapsedMs = 0;
		fill = 0;
		let elapsed = 0;
		let last = performance.now();
		let raf: number;
		const tick = (now: number) => {
			const dt = Math.max(0, now - last);
			last = now;
			elapsed += dt;
			elapsedMs = Math.min(elapsed, interval);
			fill = Math.min(elapsed / interval, 1);
			if (elapsed >= interval) {
				go(index + 1);
				return;
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});

	function resetTimer() {
		elapsedMs = 0;
		fill = 0;
		timerRestart += 1;
	}

	function go(i: number) {
		if (slides.length === 0) return;
		index = ((i % slides.length) + slides.length) % slides.length;
		resetTimer();
	}

	function toggleManualPause() {
		if (!autoplayAvailable) return;
		manualPaused = !manualPaused;
	}

	function isInteractiveTarget(target: EventTarget | null) {
		return (
			target instanceof Element &&
			!!target.closest(
				'a, button, input, select, textarea, video, iframe, [role="button"], [role="link"], [data-carousel-playback-control]'
			)
		);
	}

	function suppressNextClick() {
		suppressClickUntil = performance.now() + 100;
	}

	function clearHoldTimer() {
		if (holdTimer !== null) {
			clearTimeout(holdTimer);
			holdTimer = null;
		}
	}

	function cancelHold() {
		clearHoldTimer();
		holdTriggered = false;
		holdPaused = false;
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

	function isFocusExemptTarget(target: EventTarget | null) {
		return (
			target instanceof Element &&
			!!target.closest('[data-carousel-playback-control], [data-carousel-indicator]')
		);
	}

	function onFocusIn(e: FocusEvent) {
		const target = e.target as Node | null;
		if (!region?.contains(target)) return;
		if (isFocusExemptTarget(target)) return;
		focusPaused = true;
	}

	function onFocusOut(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (!region?.contains(next)) {
			focusPaused = false;
			return;
		}
		if (isFocusExemptTarget(next)) {
			focusPaused = false;
		}
	}

	function onIndicatorKeydown(e: KeyboardEvent, i: number) {
		if (e.key !== 'Enter') return;
		e.preventDefault();
		e.stopPropagation();
		go(i);
	}

	function onIndicatorKeyup(e: KeyboardEvent, i: number) {
		if (e.key !== ' ') return;
		e.preventDefault();
		e.stopPropagation();
		go(i);
	}

	/* ── click / tap ── */
	function onSlideClick(e: MouseEvent) {
		if (
			!autoplayAvailable ||
			performance.now() < suppressClickUntil ||
			isInteractiveTarget(e.target)
		) {
			return;
		}
		toggleManualPause();
	}

	/* ── pointer: tap, swipe, hold-to-pause ── */
	function onPointerDown(e: PointerEvent) {
		if (slides.length < 2 || isInteractiveTarget(e.target)) return;
		startX = e.clientX;
		pointerId = e.pointerId;
		pointerActive = true;
		dragging = false;
		holdTriggered = false;
		dragX = 0;
		(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
		clearHoldTimer();
		if (e.pointerType === 'touch' || e.pointerType === 'pen') {
			holdTimer = setTimeout(() => {
				holdTimer = null;
				if (pointerActive && !dragging) {
					holdTriggered = true;
					holdPaused = true;
				}
			}, HOLD_DELAY);
		}
	}

	function onPointerMove(e: PointerEvent) {
		if (!pointerActive) return;
		const dx = e.clientX - startX;
		if (!dragging && Math.abs(dx) > MOVE_THRESHOLD) {
			dragging = true;
			if (holdTriggered || holdPaused) cancelHold();
			else clearHoldTimer();
		}
		if (dragging) dragX = dx;
	}

	function endPointer(e: PointerEvent, navigate: boolean) {
		if (!pointerActive) return;
		const wasDragging = dragging;
		const wasHold = holdTriggered;
		const dx = dragX;
		pointerActive = false;
		if (pointerId !== null) {
			try {
				(e.currentTarget as HTMLElement).releasePointerCapture?.(pointerId);
			} catch {
				/* pointer capture may already be released */
			}
			pointerId = null;
		}
		clearHoldTimer();
		dragging = false;
		dragX = 0;
		holdTriggered = false;

		if (wasHold) {
			holdPaused = false;
			suppressNextClick();
			return;
		}

		if (wasDragging) {
			suppressNextClick();
			if (navigate && Math.abs(dx) > DRAG_THRESHOLD) {
				go(index + (dx < 0 ? 1 : -1));
			}
			return;
		}

		if (navigate) {
			suppressNextClick();
			toggleManualPause();
		}
	}

	function onPointerUp(e: PointerEvent) {
		endPointer(e, true);
	}

	function onPointerCancel(e: PointerEvent) {
		endPointer(e, false);
	}
</script>

<svelte:window onkeydown={onKeydown} onfocusin={onFocusIn} onfocusout={onFocusOut} />

<div
	bind:this={region}
	class="relative select-none {klass}"
	style="-webkit-touch-callout: none;"
	data-autoplay={autoplayRunning ? 'running' : 'paused'}
	role="region"
	aria-roledescription="carousel"
	aria-label={ariaLabel}
	onmouseenter={() => {
		if (hoverCapable) hoverPaused = true;
	}}
	onmouseleave={() => (hoverPaused = false)}
>
	<!-- slide viewport -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel {aspect}"
		role="group"
		aria-roledescription="slide"
		aria-label="Slide {index + 1} of {slides.length}"
		onpointerdown={onPointerDown}
		onpointermove={onPointerMove}
		onpointerup={onPointerUp}
		onpointercancel={onPointerCancel}
		onclick={onSlideClick}
	>
		{#each slides as slide, i (slide.id)}
			<div
				data-carousel-slide={i}
				aria-hidden={i !== index}
				class="absolute inset-0 transition-opacity duration-slow {i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}"
				style:transform={i === index && dragging ? `translateX(${dragX * 0.25}px)` : undefined}
				style:transition={i === index && dragging ? 'none' : undefined}
			>
				{@render children(slide, i)}
			</div>
		{/each}

		<!-- dark scrim: holds the bar over any image content; invisible on dark images -->
		{#if slides.length > 1}
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-black/30 to-transparent"
			></div>
			<div class="pointer-events-none absolute inset-x-0 top-0 z-20 flex gap-1 px-2">
				{#each slides as slide, i (slide.id)}
					<button
						type="button"
						data-carousel-indicator
						aria-label="Go to slide {i + 1} of {slides.length}"
						aria-current={i === index ? 'true' : undefined}
						class="pointer-events-auto relative h-6 min-w-0 flex-1 cursor-pointer active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
						onclick={() => go(i)}
						onkeydown={(e) => onIndicatorKeydown(e, i)}
						onkeyup={(e) => onIndicatorKeyup(e, i)}
					>
						<span
							class="absolute inset-x-0 top-2 h-0.5 overflow-hidden rounded-full bg-inverse/30"
						>
							<span
								class="block h-full rounded-full bg-white"
								style:width={i < index ? '100%' : i === index ? `${Math.round(currentFill * 100)}%` : '0%'}
							></span>
						</span>
					</button>
				{/each}
			</div>
		{/if}
	</div>

	{#if autoplayAvailable}
		<div data-carousel-playback-control class="absolute bottom-3 right-3 z-30">
			<IconButton
				label={manualPaused ? 'Play slideshow' : 'Pause slideshow'}
				variant="default"
				size="medium"
				class="border border-line-subtle bg-panel/90 shadow-sm backdrop-blur"
				onclick={toggleManualPause}
			>
				{#if manualPaused}
					<Play size={18} aria-hidden="true" />
				{:else}
					<Pause size={18} aria-hidden="true" />
				{/if}
			</IconButton>
		</div>
	{/if}
</div>
