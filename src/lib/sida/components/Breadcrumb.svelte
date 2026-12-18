<script lang="ts">
	export interface Crumb {
		label: string;
		current?: boolean;
	}

	interface Props {
		/** The crumbs: { label, current? } */
		trail?: Crumb[];
		/** fired with the index of a non-current crumb when clicked */
		onNavigate?: (index: number) => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let { trail = [], onNavigate, class: klass = '' }: Props = $props();
</script>

<nav aria-label="Breadcrumb" class="flex w-full {klass}">
	<ol class="flex min-w-0 flex-wrap items-center gap-1.5 text-sm">
		{#each trail as crumb, i (i)}
			<li class="flex min-w-0 items-center gap-1.5">
				{#if i > 0}
					<span aria-hidden="true" class="select-none text-sm text-ink-disabled">/</span>
				{/if}
				{#if crumb.current}
					<span aria-current="page" title={crumb.label} class="truncate font-semibold text-ink">{crumb.label}</span>
				{:else}
					<button
						type="button"
						title={crumb.label}
						onclick={() => onNavigate?.(i)}
						class="truncate rounded-[var(--sida-radius-xs)] px-1 py-1 font-medium text-ink-secondary transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{crumb.label}
					</button>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
