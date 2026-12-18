<script lang="ts">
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

	const ring = $derived(
		size === 'lg' ? 'size-10 border-4' : size === 'sm' ? 'size-4 border-2' : 'size-6 border-2'
	);
</script>

<div role="status" class="flex flex-col items-center justify-center gap-3 py-8 {klass}">
	<span
		class="{ring} animate-spin rounded-full border-accent border-t-transparent"
		aria-hidden="true"
	></span>
	<span class="text-sm text-ink-tertiary">{label}</span>
</div>