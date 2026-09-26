<script lang="ts">
	import { Search, X } from 'lucide-svelte';
	import { fieldSurfaceClass, fieldBorderClass } from '$lib/sida/foundation/fieldBase';

	interface Props {
		label?: string;
		value?: string;
		placeholder?: string;
		disabled?: boolean;
		class?: string;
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
		class="{fieldSurfaceClass} {fieldBorderClass('')} min-h-11 pl-11 pr-11"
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