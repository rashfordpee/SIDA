<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronDown } from 'lucide-svelte';
	import type { IconComponent } from '../config/types';

	interface Props {
		label: string;
		extra?: string;
		icon?: Snippet;
		size?: 'sm' | 'md';
		chevronIcon?: IconComponent;
		onclick?: () => void;
		class?: string;
	}

	let {
		label,
		extra = '',
		icon,
		size = 'md',
		chevronIcon: ChevronIcon = ChevronDown,
		onclick,
		class: klass = ''
	}: Props = $props();
</script>

<button
	type="button"
	onclick={onclick}
	class="inline-flex {size === 'sm' ? 'min-h-9' : 'min-h-11'} max-w-full items-center gap-2 rounded-[var(--sida-radius-sm)] px-3 text-left transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) {klass}"
>
	{#if icon}
		<span aria-hidden="true" class="shrink-0 text-ink-secondary">{@render icon()}</span>
	{/if}
	<span class="flex min-w-0 flex-col leading-tight">
		<span class="truncate {size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold text-ink">{label}</span>
		{#if extra}<span class="truncate text-xs text-ink-tertiary">{extra}</span>{/if}
	</span>
	<ChevronIcon class="ml-1 shrink-0 text-ink-tertiary" size={size === 'sm' ? 14 : 16} aria-hidden="true" />
</button>