<script lang="ts">
	import { Search, X } from '@lucide/svelte';
	import { fieldOverlayClass, fieldSurfaceClass } from '$lib/sida/foundation/fieldBase';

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
		/** Runs when the clear button is clicked */
		onclear?: () => void;
		[key: string]: unknown;
	}

	let {
		label = 'Search',
		value = $bindable(),
		placeholder = 'Search…',
		disabled = false,
		class: klass = '',
		onSearch,
		onclear,
		...rest
	}: Props = $props();

	let inputId = crypto.randomUUID();
	let focused = $state(false);

	function submitSearch() {
		onSearch?.(value ?? '');
	}
</script>

<form
	class="relative group {klass}"
	onsubmit={(e) => {
		e.preventDefault();
		submitSearch();
	}}
>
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
		onfocus={() => (focused = true)}
		onblur={() => (focused = false)}
		onkeydown={(event) => {
			if (event.key === 'Enter') {
				event.preventDefault();
				submitSearch();
			}
			const userHandler = rest.onkeydown;
			if (typeof userHandler === 'function') userHandler(event);
		}}
		class="{fieldSurfaceClass} relative z-0 min-h-11 min-w-0 truncate pl-11 pr-11 placeholder:text-ellipsis"
	/>
	<fieldset aria-hidden="true" class={fieldOverlayClass({ focused, disabled })}></fieldset>
	{#if value}
		<button
			type="button"
			aria-label="Clear search"
			onclick={() => {
				value = '';
				onclear?.();
			}}
			class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-tertiary transition hover:text-ink active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<X class="size-4" />
		</button>
	{/if}
</form>