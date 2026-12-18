<script lang="ts">
	import Timer from '$lib/sida/components/Timer.svelte';
</script>

<div class="flex flex-wrap items-center gap-3">
	<Timer duration={90} label="Session countdown" />
	<Timer duration={3661} size="lg" tone="success" label="Long countdown" />
	<Timer label="Elapsed time" size="sm" tone="information" />
	<Timer duration={45} tone="warning" label="Resend window" />
</div>
