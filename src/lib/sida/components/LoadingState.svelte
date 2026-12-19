<script lang="ts">
	import Loader from '../internal/Loader.svelte';

	interface Props {
		/** The text beside the spinner */
		label?: string;
		/** Spinner size */
		size?: 'sm' | 'md' | 'lg';
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		label = 'Loading…',
		size = 'md',
		class: klass = ''
	}: Props = $props();
</script>

<div class="flex flex-col items-center justify-center gap-3 py-8 {klass}">
	<Loader {size} label={label || 'Loading'} class="text-accent" />
	<span class="text-sm text-ink-tertiary">{label}</span>
</div>