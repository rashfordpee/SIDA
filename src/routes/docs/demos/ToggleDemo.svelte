<script lang="ts">
	import Toggle from '$lib/sida/components/Toggle.svelte';
</script>

<div class="flex flex-col gap-3">
	<Toggle label="Dark mode" helper="Applies immediately" checked />
	<Toggle label="Notifications" helper="Email and push alerts" />
	<Toggle label="Weekly digest" />
</div>
