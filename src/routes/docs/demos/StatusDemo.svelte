<script lang="ts">
	import Status from '$lib/sida/components/Status.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Status status="success" label="Confirmed" />
	<Status status="warning" label="Pending" />
	<Status status="danger" label="Failed" />
	<Status status="information" label="Info" />
	<Status status="neutral" label="Neutral" />
</div>