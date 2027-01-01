<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** The icon to show */
		children: Snippet;
		/** The accessible label (required — there is no visible text) */
		label: string;
		/** Which look */
		variant?: 'default' | 'subtle' | 'ghost' | 'danger' | 'accent';
		/** Button size: small, medium, or large */
		size?: 'small' | 'medium' | 'large';
		/** Disables the button */
		disabled?: boolean;
		/** Extra classes on the root element. */
		class?: string;
		[key: string]: unknown;
	}

	let {
		children,
		label,
		variant = 'default',
		size = 'medium',
		disabled = false,
		class: klass = '',
		...rest
	}: Props = $props();

	const sizeClass = $derived(
		{
			small: 'size-9',
			medium: 'size-11',
			large: 'size-12'
		}[size]
	);

	const variantClass = $derived(
		{
			default: 'text-ink-secondary hover:bg-elevated hover:text-ink active:translate-y-px',
			subtle: 'text-accent-text hover:bg-accent-subtle active:translate-y-px',
			ghost: 'bg-transparent text-ink-secondary hover:bg-elevated hover:text-ink active:translate-y-px',
			danger: 'text-danger hover:bg-danger-subtle active:translate-y-px',
			accent: 'bg-accent text-accent-contrast hover:bg-accent-hover shadow-sm active:brightness-90'
		}[variant]
	);

	const base =
		'inline-flex shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] ' +
		'transition disabled:pointer-events-none disabled:opacity-50 ' +
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) focus-visible:outline-solid';
</script>

<button
	{...rest}
	type="button"
	aria-label={label}
	{disabled}
	class="{base} {sizeClass} {variantClass} {klass}"
>
	{@render children()}
</button>