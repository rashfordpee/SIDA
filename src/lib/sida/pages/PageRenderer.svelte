<script lang="ts">
	import type { PageDef } from '$lib/sida/config/pageRegistry';

	interface Props {
		page: PageDef;
		data?: unknown;
	}

	let { page, data }: Props = $props();

	const C = $derived(page.component);
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8">
	<div>
		<h1 class="text-lg font-bold text-ink">{page.title}</h1>
		<p class="mt-2 text-sm text-ink-secondary">{page.description}</p>
	</div>

	<C {data} />
</div>