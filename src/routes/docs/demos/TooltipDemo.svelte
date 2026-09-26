<script lang="ts">
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
</script>

<div class="flex items-center gap-4">
	<Tooltip content="This is a helpful hint">
		<span class="cursor-default rounded border border-line-subtle px-3 py-1.5 text-sm text-ink-secondary">Hover me</span>
	</Tooltip>
</div>