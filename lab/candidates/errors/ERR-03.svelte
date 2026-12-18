<script lang="ts">
	import { CircleAlert, RotateCcw } from '@lucide/svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let retrying = $state(false);
</script>

<div class="flex w-full flex-col gap-4 rounded-[8px] border border-line-subtle bg-canvas p-5 shadow-sm {klass}">
	<div class="flex items-start gap-3">
		<span aria-hidden="true" class="mt-0.5 shrink-0 text-danger"><CircleAlert class="size-5" /></span>
		<div class="min-w-0 flex-1">
			<p class="text-sm font-semibold text-ink">This payment was not completed</p>
			<p class="mt-0.5 text-sm leading-relaxed text-ink-secondary">
				The bank declined the request before any money moved. Nothing was deducted from your wallet.
			</p>
			<p class="mt-2 text-xs text-ink-tertiary">Reference YOU-48213 · {retrying ? 'Retrying…' : 'Failed a moment ago'}</p>
		</div>
	</div>
	<div class="flex flex-wrap items-center gap-2 border-t border-line-subtle pt-3">
		<button
			type="button"
			onclick={() => (retrying = !retrying)}
			class="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<RotateCcw class="size-4" aria-hidden="true" />
			{retrying ? 'Retrying…' : 'Try again'}
		</button>
		<button
			type="button"
			class="inline-flex min-h-11 items-center rounded-[4px] px-4 text-sm font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			Choose another method
		</button>
	</div>
</div>