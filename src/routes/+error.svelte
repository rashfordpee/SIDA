<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import NotFound from '$lib/sida/components/NotFound.svelte';
	import PageError from '$lib/sida/components/PageError.svelte';

	const status = $derived(page.status);
	const message = $derived(page.error?.message ?? '');

	function goHome() {
		goto('/');
	}

	function reload() {
		location.reload();
	}
</script>

<svelte:head>
	<title>{status === 404 ? 'Page not found' : 'Something went wrong'} · YOUreka</title>
</svelte:head>

<div class="flex min-h-dvh w-full items-center justify-center bg-canvas px-gutter py-16 text-ink md:px-8">
	<div class="w-full max-w-lg">
		{#if status === 404}
			<NotFound
				title="Page not found"
				description={message || 'The page you’re looking for doesn’t exist or has moved.'}
				actionLabel="Back to home"
				onAction={goHome}
			/>
		{:else}
			<PageError
				title="Something went wrong"
				description={message || 'An unexpected error occurred. Reload the page or head back home.'}
				primaryLabel="Reload page"
				secondaryLabel="Back to home"
				onPrimary={reload}
				onSecondary={goHome}
			/>
		{/if}
	</div>
</div>
