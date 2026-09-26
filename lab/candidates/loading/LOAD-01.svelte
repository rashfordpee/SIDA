<script lang="ts">
	import WorkingMark from './_shared/WorkingMark.svelte';

	let { class: klass = '' }: { class?: string } = $props();
</script>

<WorkingMark size={24} class={klass} />