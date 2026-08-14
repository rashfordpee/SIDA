<script lang="ts">
	import { Search } from 'lucide-svelte';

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
	<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-tertiary">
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
		class="min-h-11 w-full rounded-full border border-line-default bg-panel py-2.5 pl-9 pr-3 text-[16px] text-ink placeholder:text-ink-tertiary transition hover:border-line-strong focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:opacity-50"
	/>
</div>