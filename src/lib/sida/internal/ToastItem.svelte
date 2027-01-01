<script lang="ts">
	import { onMount } from 'svelte';
	import { X } from '@lucide/svelte';
	import {
		TOAST_AUTO_DISMISS_MS,
		finalizeToastDismiss,
		isToastAutoDismiss,
		toasts,
		registerToastExit,
		type Toast,
		type ToastTone
	} from '$lib/sida/foundation/toasts';

	interface Props {
		toast: Toast;
	}

	let { toast }: Props = $props();

	const tones: Record<ToastTone, { bar: string; icon: string; text: string }> = {
		success: { bar: 'bg-success', icon: 'text-success', text: 'text-success' },
		information: { bar: 'bg-information', icon: 'text-information', text: 'text-information' },
		warning: { bar: 'bg-warning', icon: 'text-warning', text: 'text-warning' },
		danger: { bar: 'bg-danger', icon: 'text-danger', text: 'text-danger' },
		neutral: { bar: 'bg-ink-tertiary', icon: 'text-ink-tertiary', text: 'text-ink-tertiary' }
	};

	const autoDismiss = $derived(isToastAutoDismiss(toast.id));
	const urgent = $derived(toast.tone === 'warning' || toast.tone === 'danger');
	const tone = $derived(tones[toast.tone]);

	let cardEl = $state<HTMLDivElement>();
	let entered = $state(false);
	let exiting = $state(false);
	let paused = $state(false);
	let finished = false;

	let remaining = TOAST_AUTO_DISMISS_MS;
	let startedAt = 0;
	let timeoutId: ReturnType<typeof setTimeout> | undefined;
	let exitFallback: ReturnType<typeof setTimeout> | undefined;
	let hovered = false;
	let focused = false;

	function clearDismissTimer() {
		if (timeoutId !== undefined) {
			clearTimeout(timeoutId);
			timeoutId = undefined;
		}
	}

	function startDismissTimer() {
		if (!autoDismiss || paused || exiting || remaining <= 0 || timeoutId !== undefined) return;
		startedAt = performance.now();
		timeoutId = setTimeout(() => {
			timeoutId = undefined;
			remaining = 0;
			requestExit();
		}, remaining);
	}

	function pauseDismissTimer() {
		if (timeoutId === undefined) return;
		clearTimeout(timeoutId);
		timeoutId = undefined;
		remaining = Math.max(0, remaining - (performance.now() - startedAt));
	}

	function syncPause() {
		const nextPaused = hovered || focused;
		if (paused === nextPaused) return;
		paused = nextPaused;
		if (paused) pauseDismissTimer();
		else startDismissTimer();
	}

	function onPointerEnter() {
		hovered = true;
		syncPause();
	}

	function onPointerLeave() {
		hovered = false;
		syncPause();
	}

	function onFocusIn() {
		focused = true;
		syncPause();
	}

	function onFocusOut(event: FocusEvent) {
		const next = event.relatedTarget as Node | null;
		if (next && cardEl?.contains(next)) return;
		focused = false;
		syncPause();
	}

	function finishExit() {
		if (finished) return;
		finished = true;
		if (exitFallback !== undefined) {
			clearTimeout(exitFallback);
			exitFallback = undefined;
		}
		finalizeToastDismiss(toast.id);
	}

	function requestExit() {
		if (exiting || finished) return;
		exiting = true;
		paused = true;
		clearDismissTimer();
		if (
			typeof window !== 'undefined' &&
			typeof window.matchMedia === 'function' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			finishExit();
			return;
		}
		exitFallback = setTimeout(finishExit, 250);
	}

	function onTransitionEnd(event: TransitionEvent) {
		if (!exiting || event.target !== event.currentTarget) return;
		if (event.propertyName === 'opacity' || event.propertyName === 'transform') {
			finishExit();
		}
	}

	onMount(() => {
		const unregister = registerToastExit(toast.id, requestExit);
		const frame = requestAnimationFrame(() => {
			entered = true;
		});
		startDismissTimer();
		return () => {
			cancelAnimationFrame(frame);
			clearDismissTimer();
			if (exitFallback !== undefined) clearTimeout(exitFallback);
			unregister();
		};
	});
</script>

<div
	bind:this={cardEl}
	role={urgent ? 'alert' : 'status'}
	aria-live={urgent ? 'assertive' : 'polite'}
	aria-atomic="true"
	onpointerenter={onPointerEnter}
	onpointerleave={onPointerLeave}
	onfocusin={onFocusIn}
	onfocusout={onFocusOut}
	ontransitionend={onTransitionEnd}
	class="toast-card pointer-events-auto relative flex w-full max-w-md items-start gap-3 overflow-hidden rounded-[var(--sida-radius-sm)] bg-panel shadow-md ring-1 ring-line-subtle transition-[translate,opacity] ease-out sm:w-80 {exiting
		? 'translate-y-1 opacity-0 duration-fast'
		: entered
			? 'translate-y-0 opacity-100 duration-base'
			: 'translate-y-2 opacity-0 duration-base'}"
>
	<svg
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
		class="mt-3 ml-4 size-4.5 shrink-0 {tone.icon}"
	>
		<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
		<g
			fill="none"
			stroke="white"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			{#if toast.tone === 'success'}
				<path d="m9 12 2 2 4-4" />
			{:else if toast.tone === 'danger'}
				<path d="m15 9-6 6" />
				<path d="m9 9 6 6" />
			{:else if toast.tone === 'warning'}
				<path d="M12 8v4" />
				<path d="M12 16h.01" />
			{:else}
				<path d="M12 16v-4" />
				<path d="M12 8h.01" />
			{/if}
		</g>
	</svg>

	<div class="min-w-0 flex-1 py-3 pr-2">
		<p class="break-words text-sm font-semibold text-ink">{toast.title}</p>
		{#if toast.description}
			<p class="mt-1 break-words text-sm text-ink-secondary">{toast.description}</p>
		{/if}
		{#if toast.actionLabel && toast.onAction}
			<button
				type="button"
				onclick={toast.onAction}
				class="mt-1.5 text-sm font-semibold {tone.text} transition hover:opacity-80 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{toast.actionLabel}
			</button>
		{/if}
	</div>

	<button
		type="button"
		aria-label="Dismiss notification"
		onclick={() => toasts.dismiss(toast.id)}
		class="mr-1 mt-1 flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-state-hover hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
	>
		<X size={18} />
	</button>

	{#if autoDismiss}
		<span
			aria-hidden="true"
			style={`--toast-duration: ${TOAST_AUTO_DISMISS_MS}ms`}
			class="toast-progress absolute inset-x-0 bottom-0 h-0.5 origin-left {tone.bar} {paused
				? 'toast-progress--paused'
				: ''}"
		></span>
	{/if}
</div>

<style>
	.toast-progress {
		animation: toast-progress-deplete var(--toast-duration, 4200ms) linear forwards;
	}

	.toast-progress--paused {
		animation-play-state: paused;
	}

	@keyframes toast-progress-deplete {
		from {
			transform: scaleX(1);
		}
		to {
			transform: scaleX(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.toast-card {
			transition: none !important;
			transform: none !important;
			translate: none !important;
		}

		.toast-progress {
			display: none;
		}
	}
</style>
