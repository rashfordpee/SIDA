<script lang="ts">
	import { Pencil } from 'lucide-svelte';

	interface Field {
		label: string;
		value: string;
		onedit?: () => void;
	}

	interface Props {
		title?: string;
		fields: Field[];
		class?: string;
	}

	let {
		title = '',
		fields,
		class: klass = ''
	}: Props = $props();
</script>

<div class="overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel {klass}">
	{#if title}
		<div class="border-b border-line-subtle bg-elevated px-4 py-3">
			<h3 class="text-sm font-semibold text-ink">{title}</h3>
		</div>
	{/if}
	<dl class="divide-y divide-line-subtle">
		{#each fields as field (field.label)}
			<div class="flex items-start justify-between gap-3 px-4 py-3">
				<div class="min-w-0">
					<dt class="text-xs text-ink-tertiary">{field.label}</dt>
					<dd class="mt-1 text-sm font-medium text-ink">{field.value}</dd>
				</div>
				{#if field.onedit}
					<button
						type="button"
						onclick={field.onedit}
						aria-label="Edit {field.label}"
						class="flex size-11 shrink-0 items-center justify-center rounded-[var(--sida-radius-sm)] text-ink-tertiary transition hover:bg-elevated hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
					>
						<Pencil size={15} />
					</button>
				{/if}
			</div>
		{/each}
	</dl>
</div>