<script lang="ts">
	import { toasts } from '$lib/sida/foundation/toasts';
	import ToastItem from '$lib/sida/internal/ToastItem.svelte';
</script>

<div
	class="pointer-events-none fixed inset-x-0 top-0 z-[60] flex flex-col gap-3 pt-[max(16px,env(safe-area-inset-top))] pb-4 pl-4 pr-4 sm:items-end sm:pt-[max(20px,env(safe-area-inset-top))] sm:pb-5 sm:pl-5 sm:pr-5"
>
	{#each $toasts as toast (toast.id)}
		<ToastItem {toast} />
	{/each}
</div>
