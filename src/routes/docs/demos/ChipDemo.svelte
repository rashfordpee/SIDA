<script lang="ts">
	import Chip from '$lib/sida/components/Chip.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Chip label="Design" />
	<Chip label="Selected" selected />
	<Chip label="Removable" removable />
</div>