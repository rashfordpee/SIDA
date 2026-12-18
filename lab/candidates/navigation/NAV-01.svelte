<script lang="ts">
	import { ArrowLeft } from '@lucide/svelte';

	interface Crumb {
		label: string;
		current?: boolean;
	}

	interface Props {
		trail?: Crumb[];
		class?: string;
	}

	let {
		trail = [
			{ label: 'Home' },
			{ label: 'Money' },
			{ label: 'Transactions' },
			{ label: 'YOU-48213', current: true }
		],
		class: klass = ''
	}: Props = $props();

	let back = $state(false);
</script>

<nav aria-label="Breadcrumb" class="flex w-full flex-col gap-2 {klass}">
	{#if back}
		<p class="sr-only">Navigated back to the previous level</p>
	{:else}
		<ol class="flex min-w-0 flex-wrap items-center gap-1.5 text-sm">
			{#each trail as crumb, i (i)}
				<li class="flex min-w-0 items-center gap-1.5">
					{#if i > 0}
						<span aria-hidden="true" class="select-none text-sm text-ink-disabled">/</span>
					{/if}
					{#if crumb.current}
						<span aria-current="page" class="truncate font-semibold text-ink">{crumb.label}</span>
					{:else}
						<button
							type="button"
							class="truncate rounded-[4px] px-1 py-1 font-medium text-ink-secondary transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
						>
							{crumb.label}
						</button>
					{/if}
				</li>
			{/each}
		</ol>
	{/if}

	<div class="border-t border-line-subtle pt-2">
		<button
			type="button"
			onclick={() => (back = !back)}
			class="group -ml-1 inline-flex h-10 items-center gap-1.5 rounded-[4px] px-1 text-sm font-medium text-ink-secondary transition hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<ArrowLeft class="size-4 shrink-0 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
			Back to {trail.length > 1 ? trail[trail.length - 2].label : 'previous'}
		</button>
	</div>
</nav>