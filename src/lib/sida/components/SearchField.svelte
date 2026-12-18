<script lang="ts">
	import { Search, X } from '@lucide/svelte';
	import { fieldSurfaceClass, fieldBorderClass } from '$lib/sida/foundation/fieldBase';

	interface Props {
		/** The accessible label */
		label?: string;
		/** The search text (two-way) */
		value?: string;
		/** Greyed-out hint text */
		placeholder?: string;
		/** Disables the field */
		disabled?: boolean;
		/** Extra classes on the root element. */
		class?: string;
		/** Runs when the search is submitted */
		onSearch?: (value: string) => void;
		[key: string]: unknown;
	}

	let {
		label = 'Search',
		value = $bindable(),
		placeholder = 'Search…',
		disabled = false,
		class: klass = '',
		...rest
	}: Props = $props();

	let inputId = crypto.randomUUID();
</script>

<div class="relative {klass}">
	<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-ink-tertiary">
		<Search class="size-4" />
	</span>
	<input
		{...rest}
		id={inputId}
		type="search"
		aria-label={label}
		bind:value
		{placeholder}
		{disabled}
		class="{fieldSurfaceClass} {fieldBorderClass('')} min-h-11 min-w-0 truncate pl-11 pr-11 placeholder:text-ellipsis"
	/>
	{#if value}
		<button
			type="button"
			aria-label="Clear search"
			onclick={() => (value = '')}
			class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-tertiary transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<X class="size-4" />
		</button>
	{/if}
</div>