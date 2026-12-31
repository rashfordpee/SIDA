<script lang="ts">
	import type { LandingContent } from '$lib/sida/landing/content/types';
	import PublicPage from '$lib/sida/landing/PublicPage.svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';

	let { data, params }: { data: { content: LandingContent }; params: { page: string } } = $props();

	const page = $derived(data.content.pages.find((p) => p.id === params.page));
</script>

{#if page}
	<div class="mx-auto w-full max-w-[64rem] px-gutter pt-8 md:px-8">
		<BackNavigation
			parent={data.content.name}
			href={`/landing/${data.content.product}`}
			flush
		/>
	</div>
	<PublicPage {page} />
{/if}