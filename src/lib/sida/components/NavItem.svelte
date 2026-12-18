<script lang="ts">
	import type { Snippet } from 'svelte';
	import Pill from './Pill.svelte';

	interface Props {
		/** The row label */
		label: string;
		/** Icon before the label */
		icon?: Snippet;
		/** Whether it looks like the current page */
		active?: boolean;
		/** Disables the row */
		disabled?: boolean;
		/** Count or label chip on the row */
		badge?: string;
		/** Icon-only mode for narrow rails */
		collapsed?: boolean;
		/** Runs when tapped */
		onclick?: () => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label,
		icon,
		active = false,
		disabled = false,
		badge = '',
		collapsed = false,
		onclick,
		class: klass = ''
	}: Props = $props();
</script>

<button
	type="button"
	onclick={onclick}
	disabled={disabled}
	aria-label={collapsed ? label : undefined}
	aria-current={active ? 'page' : undefined}
	class="group relative flex h-11 w-full items-center gap-3 rounded-[var(--sida-radius-sm)] px-3 text-sm transition {
		disabled ? 'pointer-events-none opacity-40' :
		active ? 'bg-accent-subtle text-accent-text font-semibold' :
		'text-ink-secondary hover:bg-elevated hover:text-ink'
	} {collapsed ? 'justify-center px-0' : ''} {klass}"
>
	{#if icon}
		<span aria-hidden="true" class="inline-flex shrink-0 items-center {active ? 'text-accent-text' : 'text-ink-secondary'}">
			{@render icon()}
		</span>
	{/if}
	{#if !collapsed}
		<span class="truncate">{label}</span>
		{#if badge}
			<Pill tone="accent" size="md" weight="semibold" class="ml-auto">{badge}</Pill>
		{/if}
	{/if}
</button>