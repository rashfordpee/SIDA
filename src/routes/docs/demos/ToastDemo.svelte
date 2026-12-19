<script lang="ts">
	import Toast from '$lib/sida/components/Toast.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import { toasts } from '$lib/sida/foundation/toasts';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button
		size="small"
		onclick={() => toasts.push({ title: 'Payment confirmed', description: 'YOU-48213 was delivered to Lagos Industrial Suppliers.', tone: 'success' })}
	>
		Success
	</Button>
	<Button
		size="small"
		variant="secondary"
		onclick={() => toasts.push({ title: 'Receipt ready', description: 'Your reference #YOU-48213 receipt can be downloaded now.', tone: 'information' })}
	>
		Information
	</Button>
	<Button
		size="small"
		variant="secondary"
		onclick={() => toasts.push({ title: 'Review before sending', description: 'This account is outside your usual payment pattern.', tone: 'warning', actionLabel: 'Review' })}
	>
		Warning
	</Button>
	<Button
		size="small"
		variant="danger"
		onclick={() => toasts.push({ title: 'Payment failed', description: 'The network rejected the request. You can retry in a moment.', tone: 'danger' })}
	>
		Danger
	</Button>
	<Button
		size="small"
		variant="secondary"
		onclick={() => toasts.push({ title: 'Update available', description: 'A new build of the Command Centre is available.', tone: 'neutral' })}
	>
		Neutral
	</Button>
</div>

<Toast />