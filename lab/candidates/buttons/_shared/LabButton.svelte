<script lang="ts">
	import type { Snippet } from 'svelte';

	export type ButtonTreatment = 'core' | 'quiet' | 'dense';

	interface Props {
		treatment?: ButtonTreatment;
		variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'subtle';
		size?: 'small' | 'medium' | 'large';
		busy?: boolean;
		disabled?: boolean;
		block?: boolean;
		iconOnly?: boolean;
		ariaLabel?: string;
		children?: Snippet;
		class?: string;
		[key: string]: unknown;
	}

	let {
		treatment = 'core',
		variant = 'primary',
		size = 'medium',
		busy = false,
		disabled = false,
		block = false,
		iconOnly = false,
		ariaLabel = '',
		children,
		class: klass = '',
		...rest
	}: Props = $props();

	const treatmentClass = $derived(
		{
			core: 'px-4 text-sm gap-2 rounded-[4px]',
			quiet: 'px-3 text-sm gap-2 rounded-[4px]',
			dense: 'px-3 text-[13px] gap-1.5 rounded-[4px]'
		}[treatment]
	);

	const sizeClass = $derived(
		iconOnly
			? ''
			: size === 'large'
				? (treatment === 'dense' ? 'px-4' : 'px-5 text-base')
				: size === 'small'
					? (treatment === 'dense' ? 'px-2.5' : 'px-3')
					: ''
	);

	/** standard core/quiet buttons are 50px tall; icon-only becomes an exact square */
	const heightClass = $derived(
		iconOnly
			? (treatment === 'dense' || size === 'small' ? 'size-9' : size === 'large' ? 'size-12' : 'size-11')
			: size === 'large'
				? (treatment === 'dense' ? 'min-h-11' : 'min-h-12')
				: size === 'small'
					? (treatment === 'dense' ? 'min-h-8' : 'min-h-9')
					: treatment === 'dense'
						? 'min-h-9'
						: 'min-h-[50px]'
	);

	const variantClass = $derived(
		{
			primary:
				'bg-accent text-accent-contrast font-medium shadow-sm hover:bg-accent-hover active:brightness-90',
			secondary:
				'bg-panel text-ink border border-line-default hover:bg-elevated shadow-sm active:translate-y-px',
			danger:
				'bg-danger text-white font-medium shadow-sm hover:brightness-105 active:brightness-90',
			ghost:
				'bg-transparent text-ink-secondary hover:bg-elevated hover:text-ink active:translate-y-px',
			subtle:
				'bg-accent-subtle text-accent-text font-medium hover:bg-accent-subtle active:translate-y-px'
		}[variant]
	);

	const base =
		'inline-flex items-center justify-center whitespace-nowrap font-medium transition ' +
		'select-none disabled:pointer-events-none disabled:opacity-50 ' +
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) focus-visible:outline-solid';
</script>

<button
	{...rest}
	type="button"
	disabled={disabled || busy}
	aria-label={iconOnly ? ariaLabel : undefined}
	aria-busy={busy}
	class="{base} {treatmentClass} {sizeClass} {heightClass} {variantClass} {iconOnly ? 'min-w-0 px-0' : ''} {block ? 'w-full' : ''} {klass}"
>
	{#if busy}
		<span aria-hidden="true" class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
		<span class="sr-only">Working…</span>
		{#if !iconOnly}<span class="truncate">{@render children?.()}</span>{/if}
	{:else}
		{#if children}<span class="truncate">{@render children()}</span>{/if}
	{/if}
</button>