<script lang="ts">
	export type PillTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'information';
	export type PillSize = 'xs' | 'sm' | 'md' | 'lg';
	export type PillVariant = 'subtle' | 'solid';
	export type PillWeight = 'normal' | 'medium' | 'semibold' | 'bold';
	export type PillRadius = 'full' | 'sm';

	interface Props {
		/** Which color meaning */
		tone?: PillTone;
		/** How big: extra-small to large */
		size?: PillSize;
		/** Tinted background or solid fill */
		variant?: PillVariant;
		/** How heavy the text is */
		weight?: PillWeight;
		/** corner shape: 'full' (pill, PILL-01 count badge) or 'sm' (4px, PILL-02 status) */
		radius?: PillRadius;
		/** numeric count to display instead of children; capped at `max` */
		count?: number;
		/** cap for the count badge (default 99 → "99+") */
		max?: number;
		/** Extra classes on the root element. */
		class?: string;
		/** The badge text */
		children?: import('svelte').Snippet;
	}

	let {
		tone = 'neutral',
		size = 'md',
		variant = 'subtle',
		weight = 'medium',
		radius = 'full',
		count,
		max = 99,
		class: klass = '',
		children
	}: Props = $props();

	const sizes: Record<PillSize, string> = {
		xs: 'h-4 min-w-4 px-1 text-xs',
		sm: 'px-2 py-0.5 text-xs',
		md: 'px-2 py-1 text-xs',
		lg: 'px-2.5 py-1 text-sm'
	};

	const weights: Record<PillWeight, string> = {
		normal: 'font-normal',
		medium: 'font-medium',
		semibold: 'font-semibold',
		bold: 'font-bold'
	};

	const subtle: Record<PillTone, string> = {
		neutral: 'text-ink-secondary bg-elevated',
		accent: 'text-accent-text bg-accent-subtle',
		success: 'text-success bg-success-subtle',
		warning: 'text-warning bg-warning-subtle',
		danger: 'text-danger bg-danger-subtle',
		information: 'text-information bg-information-subtle'
	};

	const solid: Record<PillTone, string> = {
		neutral: 'text-on-contrast bg-inverse',
		accent: 'text-accent-contrast bg-accent',
		success: 'text-white bg-success',
		warning: 'text-white bg-warning',
		danger: 'text-white bg-danger',
		information: 'text-white bg-information'
	};

	const toneClass = $derived(variant === 'solid' ? solid[tone] : subtle[tone]);
</script>

<!--
	Shared SIDA pill / badge / count indicator.

	Alignment rule: adjacent text + pill compositions use visual centre
	alignment, NOT baseline alignment. This component centres its own
	internal contents (inline-flex + items-center + justify-center); the
	parent row centres the Pill relative to neighbouring text via
	`display:flex; align-items:center`. Pill owns vertical centring,
	whitespace, height/size, horizontal padding, typography, radius and the
	semantic tone. Positioning (e.g. `absolute` overlays) stays at the call
	site via `class`.
-->
<span
	class="inline-flex max-w-full shrink-0 items-center justify-center overflow-hidden text-ellipsis whitespace-nowrap {radius === 'sm' ? 'rounded-[var(--sida-radius-xs)]' : 'rounded-full'} {sizes[size]} {weights[weight]} {toneClass} {klass}">
	{#if count !== undefined}
		<span class="tabular-nums">{count > max ? `${max}+` : count}</span>
	{:else}
		{@render children?.()}
	{/if}
</span>