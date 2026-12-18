<script lang="ts">
	import { Copy, Check } from 'lucide-svelte';
	import { middleTruncate } from '../foundation/format';

	export interface KeyValueRow {
		label: string;
		value: string;
		/** render the value in a mono face (refs, IDs, tokens) */
		mono?: boolean;
		/** show a copy button for the full value */
		copyable?: boolean;
	}

	interface Props {
		/** The rows: { label, value, mono?, copyable? } */
		rows: KeyValueRow[];
		/** Extra classes on the root element. */
		class?: string;
	}

	let { rows, class: klass = '' }: Props = $props();

	let copied = $state<string | null>(null);

	async function copy(v: string) {
		try {
			await navigator.clipboard.writeText(v);
		} catch {
			return;
		}
		copied = v;
		setTimeout(() => (copied = null), 1600);
	}
</script>

<dl class="divide-y divide-line-subtle overflow-hidden rounded-[var(--sida-radius-xs)] border border-line-subtle bg-canvas {klass}">
	{#each rows as row (row.label)}
		<div class="flex items-center justify-between gap-4 px-4 py-2.5">
			<dt class="shrink-0 text-sm text-ink-tertiary">{row.label}</dt>
			<dd class="flex min-w-0 items-center justify-end gap-1.5">
				<span
					class="min-w-0 truncate text-sm text-ink {row.mono ? 'font-mono text-[13px]' : ''}"
					title={row.value}
				>
					{middleTruncate(row.value)}
				</span>
				{#if row.copyable}
					<button
						type="button"
						aria-label={`Copy ${row.label}`}
						onclick={() => copy(row.value)}
						class="flex size-8 shrink-0 items-center justify-center rounded-[var(--sida-radius-xs)] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{#if copied === row.value}
							<Check class="size-3.5 text-success" aria-hidden="true" />
						{:else}
							<Copy class="size-3.5" aria-hidden="true" />
						{/if}
					</button>
				{/if}
			</dd>
		</div>
	{/each}
</dl>
