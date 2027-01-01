<script lang="ts">
	import { ArrowLeft } from '@lucide/svelte';
	import type { IconComponent } from '../config/types';

	interface Props {
		/** stable parent destination name (e.g. 'Home'); null renders a bare "Back" for contextual screens */
		parent?: string | null;
		/** Icon shown before the label (defaults to ArrowLeft) */
		icon?: IconComponent;
		/** The button label */
		label?: string;
		/** Renders as an anchor when provided */
		href?: string;
		/** Runs when tapped */
		onclick?: () => void;
		/** Omits the baked bottom margin when true (default false) */
		flush?: boolean;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		parent = null,
		icon: Icon = ArrowLeft,
		label,
		href,
		onclick,
		flush = false,
		class: klass = ''
	}: Props = $props();

	const ariaLabel = $derived(label ?? (parent ? `Back to ${parent}` : 'Back to where you were'));
	const text = $derived(label ?? (parent ? `Back to ${parent}` : 'Back'));
	const baseClass = $derived(
		`group -ml-2 inline-flex h-11 items-center gap-1.5 rounded-[var(--sida-radius-xs)] px-2 text-sm font-medium text-ink-secondary transition active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) hover:text-accent-text ${flush ? '' : 'mb-3'} ${klass}`
	);
</script>

{#snippet content()}
	<Icon size={17} aria-hidden="true" class="shrink-0" />
	<span class="min-w-0 truncate">{text}</span>
{/snippet}

{#if href}
	<a {href} {onclick} aria-label={ariaLabel} class="no-underline {baseClass}">
		{@render content()}
	</a>
{:else}
	<button type="button" {onclick} aria-label={ariaLabel} class={baseClass}>
		{@render content()}
	</button>
{/if}