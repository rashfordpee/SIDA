<script lang="ts">
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';

	interface Props {
		total?: number;
		class?: string;
	}

	let { total = 42, class: klass = '' }: Props = $props();

	let page = $state(1);
	const perPage = 10;
	const pages = $derived(Math.max(1, Math.ceil(total / perPage)));

	// page numbers to show, with ellipsis for long ranges
	const visible = $derived(() => {
		const out: Array<number | 'ellipsis'> = [];
		for (let i = 1; i <= pages; i++) {
			if (i === 1 || i === pages || Math.abs(i - page) <= 1) {
				out.push(i);
			} else if (out[out.length - 1] !== 'ellipsis') {
				out.push('ellipsis');
			}
		}
		return out;
	});
</script>

<nav aria-label="Pagination" class="flex w-full flex-wrap items-center justify-between gap-3 {klass}">
	<span class="text-sm text-ink-tertiary">
		Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, total)} of {total}
	</span>
	<div class="flex items-center gap-1">
		<button
			type="button"
			aria-label="Previous page"
			disabled={page <= 1}
			onclick={() => (page = Math.max(1, page - 1))}
			class="flex size-9 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<ChevronLeft class="size-4" aria-hidden="true" />
		</button>
		{#each visible() as p, i (i)}
			{#if p === 'ellipsis'}
				<span aria-hidden="true" class="px-1 text-sm text-ink-tertiary">…</span>
			{:else}
				<button
					type="button"
					aria-current={page === p ? 'page' : undefined}
					onclick={() => (page = p)}
					class="min-w-9 rounded-[4px] border px-2 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {page === p ? 'border-accent bg-accent text-accent-contrast' : 'border-line-default bg-canvas text-ink-secondary hover:bg-elevated'}"
				>
					{p}
				</button>
			{/if}
		{/each}
		<button
			type="button"
			aria-label="Next page"
			disabled={page >= pages}
			onclick={() => (page = Math.min(pages, page + 1))}
			class="flex size-9 items-center justify-center rounded-[4px] border border-line-default bg-canvas text-ink-secondary transition hover:bg-elevated disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<ChevronRight class="size-4" aria-hidden="true" />
		</button>
	</div>
</nav>