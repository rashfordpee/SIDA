<script lang="ts">
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';

	interface Props {
		/** How many items in total */
		total?: number;
		/** How many items each page holds */
		perPage?: number;
		/** The current page (two-way) */
		page?: number;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		total = 0,
		perPage = 10,
		page = $bindable(1),
		class: klass = ''
	}: Props = $props();

	const safePerPage = $derived(
		perPage > 0 && Number.isFinite(perPage) ? perPage : Math.max(1, total)
	);
	const pages = $derived(Math.max(1, Math.ceil(total / safePerPage)));
	const currentPage = $derived(
		Math.min(Math.max(1, Number.isFinite(page) ? Math.trunc(page) : 1), pages)
	);

	const visible = $derived.by(() => {
		const out: Array<number | 'ellipsis'> = [];
		for (let i = 1; i <= pages; i++) {
			if (i === 1 || i === pages || Math.abs(i - currentPage) <= 1) {
				out.push(i);
			} else if (out[out.length - 1] !== 'ellipsis') {
				out.push('ellipsis');
			}
		}
		return out;
	});

	const from = $derived(total === 0 ? 0 : (currentPage - 1) * safePerPage + 1);
	const to = $derived(Math.min(currentPage * safePerPage, total));
</script>

<nav aria-label="Pagination" class="flex w-full flex-wrap items-center justify-between gap-3 {klass}">
	<span class="text-sm text-ink-tertiary">
		Showing {from}–{to} of {total}
	</span>
	<div class="flex items-center gap-1">
		<button
			type="button"
			aria-label="Previous page"
			disabled={currentPage <= 1}
			onclick={() => (page = Math.max(1, currentPage - 1))}
			class="flex size-9 items-center justify-center rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas text-ink-secondary transition-[background-color,color,border-color] duration-base ease-standard hover:bg-elevated active:translate-y-px disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<ChevronLeft class="size-4" aria-hidden="true" />
		</button>
		{#each visible as p (p)}
			{#if p === 'ellipsis'}
				<span aria-hidden="true" class="px-1 text-sm text-ink-tertiary">…</span>
			{:else}
				<button
					type="button"
					aria-current={currentPage === p ? 'page' : undefined}
					onclick={() => (page = p)}
					class="min-w-9 rounded-[var(--sida-radius-xs)] border px-2 py-2 text-sm font-medium transition-[background-color,color,border-color] duration-base ease-standard focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring) {currentPage === p ? 'border-accent bg-accent text-accent-contrast active:brightness-90' : 'border-line-default bg-canvas text-ink-secondary hover:bg-elevated active:translate-y-px'}"
				>
					{p}
				</button>
			{/if}
		{/each}
		<button
			type="button"
			aria-label="Next page"
			disabled={currentPage >= pages}
			onclick={() => (page = Math.min(pages, currentPage + 1))}
			class="flex size-9 items-center justify-center rounded-[var(--sida-radius-xs)] border border-line-default bg-canvas text-ink-secondary transition-[background-color,color,border-color] duration-base ease-standard hover:bg-elevated active:translate-y-px disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<ChevronRight class="size-4" aria-hidden="true" />
		</button>
	</div>
</nav>
