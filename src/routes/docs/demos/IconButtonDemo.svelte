<script lang="ts">
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import { ExternalLink } from '@lucide/svelte';
</script>

<div class="flex items-center gap-2">
	<IconButton label="Edit"><ExternalLink class="size-4" /></IconButton>
	<IconButton label="Danger" variant="danger"><ExternalLink class="size-4" /></IconButton>
	<IconButton label="Accent" variant="accent"><ExternalLink class="size-4" /></IconButton>
</div>