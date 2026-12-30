<script lang="ts">
	import type { Snippet } from 'svelte';
	import Loader from '../internal/Loader.svelte';

	interface Props {
		/** The label text */
		children?: Snippet;
		/** Icon before the label */
		startIcon?: Snippet;
		/** Icon after the label */
		endIcon?: Snippet;
		/** Which look: primary, secondary, ghost, danger, or subtle */
		variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'subtle';
		/** How big: small, medium, or large */
		size?: 'small' | 'medium' | 'large';
		/** Stretches to fill its container */
		block?: boolean;
		/** Shows a spinner and blocks clicks while busy */
		loading?: boolean;
		/** Disables the button */
		disabled?: boolean;
		/** The HTML button type */
		type?: 'button' | 'submit' | 'reset';
		/** Set this to make it a link (same styling) */
		href?: string;
		/** Extra classes on the root element. */
		class?: string;
		[key: string]: unknown;
	}

	let {
		children,
		startIcon,
		endIcon,
		variant = 'primary',
		size = 'medium',
		block = false,
		loading = false,
		disabled = false,
		type = 'button',
		href = '',
		class: klass = '',
		...rest
	}: Props = $props();

const sizeClass = $derived(
		{
			small: 'min-h-9 px-3 text-sm gap-2 rounded-[var(--sida-radius-sm)]',
			medium: 'min-h-11 px-4 text-sm gap-2 rounded-[var(--sida-radius-sm)]',
			large: 'min-h-12 px-5 text-base gap-2 rounded-[var(--sida-radius-sm)]'
		}[size]
	);

	// Variant classes describe state through semantic utilities so tone/theme
	// remaps still apply. Interative variants only declare idle + base states;
	// hover/focus/pressed come from shared token-aware base styles below.
	const variantClass = $derived(
		{
			primary: 'bg-accent text-accent-contrast font-medium shadow-sm hover:bg-accent-hover active:brightness-90',
			secondary: 'bg-panel text-ink border border-line-default hover:bg-state-hover shadow-sm active:translate-y-px',
			ghost: 'bg-transparent text-ink-secondary hover:bg-elevated hover:text-ink active:translate-y-px',
			danger: 'bg-danger text-white font-medium shadow-sm hover:brightness-105 active:brightness-90',
			subtle: 'bg-accent-subtle text-accent-text hover:bg-accent-subtle font-medium active:translate-y-px'
		}[variant]
	);

	const base =
		'inline-flex items-center justify-center whitespace-nowrap font-medium transition ' +
		'select-none disabled:pointer-events-none disabled:opacity-50 ' +
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) focus-visible:outline-solid';

	const isBusy = $derived(loading);
	const linkBlocked = $derived(disabled || loading);
</script>

{#if href}
	<a
		{href}
		aria-busy={isBusy ? 'true' : undefined}
		aria-disabled={linkBlocked ? 'true' : undefined}
		tabindex={disabled ? -1 : undefined}
		class="sidas-btn {base} {sizeClass} {variantClass} {block ? 'w-full inline-flex' : ''} {linkBlocked ? 'pointer-events-none opacity-50' : ''} {klass}"
		{...rest}
		onclick={(e) => {
			if (linkBlocked) {
				e.preventDefault();
				return;
			}
			const userHandler = rest.onclick;
			if (typeof userHandler === 'function') userHandler(e);
		}}
	>
		{#if loading}
			<Loader size="sm" />
		{:else if startIcon}
			{@render startIcon()}
		{/if}

		{#if children}<span class="truncate">{@render children()}</span>{/if}

		{#if endIcon}
			{@render endIcon()}
		{/if}
	</a>
{:else}
	<button
		{type}
		disabled={disabled || loading}
		aria-busy={loading ? 'true' : undefined}
		class="sidas-btn {base} {sizeClass} {variantClass} {block ? 'w-full inline-flex' : ''} {klass}"
		{...rest}
	>
		{#if loading}
			<span class="relative inline-flex shrink-0 items-center justify-center">
				<Loader size="sm" />
				<span class="sr-only">Working…</span>
			</span>
		{:else if startIcon}
			{@render startIcon()}
		{/if}

		{#if children}<span class="truncate">{@render children()}</span>{/if}

		{#if endIcon}
			{@render endIcon()}
		{/if}
	</button>
{/if}