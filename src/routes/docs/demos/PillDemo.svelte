<script lang="ts">
	import Pill from '$lib/sida/components/Pill.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Pill tone="neutral">Neutral</Pill>
	<Pill tone="accent">Accent</Pill>
	<Pill tone="success">Success</Pill>
	<Pill tone="warning">Warning</Pill>
	<Pill tone="danger">Danger</Pill>
	<Pill tone="information">Info</Pill>
	<Pill tone="accent" count={5} />
</div>