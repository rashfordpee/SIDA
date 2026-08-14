<script lang="ts">
	import type { Snippet } from 'svelte';
	import Button from './Button.svelte';

	interface Props {
		open: boolean;
		title: string;
		children: Snippet;
		actions?: Snippet;
		onclose?: () => void;
		class?: string;
	}

	let {
		open = $bindable(),
		title,
		children,
		actions,
		onclose,
		class: klass = ''
	}: Props = $props();

	let shown = $state(open);
	let reveal = $state(false);
	let panel = $state<HTMLElement>();
	let previouslyFocused: HTMLElement | null = null;

	$effect(() => {
		if (open) {
			shown = true;
			previouslyFocused = document.activeElement as HTMLElement | null;
			requestAnimationFrame(() => (reveal = true));
		} else {
			reveal = false;
			const t = setTimeout(() => {
				shown = false;
				previouslyFocused?.focus?.();
				previouslyFocused = null;
			}, 200);
			return () => clearTimeout(t);
		}
	});

	function autofocus() {
		// Focus the first focusable element inside the dialog so keyboard and
		// screen-reader users land in it on open.
		const query =
			'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
		const first = panel?.querySelector<HTMLElement>(query);
		(first ?? panel)?.focus();
	}

	$effect(() => {
		if (shown && reveal) autofocus();
	});

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key !== 'Tab' || !panel) return;
		const focusables = Array.from(
			panel.querySelectorAll<HTMLElement>(
				'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
			)
		).filter((el) => !el.hasAttribute('disabled'));
		if (focusables.length === 0) return;
		const first = focusables[0];
		const last = focusables[focusables.length - 1];
		const active = document.activeElement;
		if (e.shiftKey && (active === first || !panel.contains(active))) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && active === last) {
			e.preventDefault();
			first.focus();
		}
	}

	function close() {
		open = false;
		onclose?.();
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if shown}
	<div class="fixed inset-0 z-50 flex items-end justify-center pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))] pl-4 pr-4 sm:items-center sm:p-5">
		<div
			class="absolute inset-0 bg-(--sida-surface-overlay) transition-opacity duration-200 {reveal ? 'opacity-100' : 'opacity-0'}"
			onclick={close}
			aria-hidden="true"
		></div>
		<div
			bind:this={panel}
			tabindex="-1"
			role="dialog"
			aria-modal="true"
			aria-label={title}
			class="relative flex w-full max-w-md flex-col rounded-[var(--sida-radius-sm)] bg-panel shadow-lg transition-all duration-200 ease-standard {reveal ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'} {klass}"
		>
			<header class="flex items-center gap-3 border-b border-line-subtle px-5 py-4">
				<h2 class="flex-1 text-base font-semibold text-ink">{title}</h2>
				<button type="button" aria-label="Close dialog" onclick={close} class="flex size-11 items-center justify-center rounded-full text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
				</button>
			</header>
			<div class="px-5 py-4">{@render children()}</div>
			{#if actions}
				<footer class="flex flex-col-reverse gap-2 border-t border-line-subtle px-5 py-4 sm:flex-row sm:justify-end">
					{@render actions()}
				</footer>
			{/if}
		</div>
	</div>
{/if}