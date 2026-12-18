<script lang="ts">
	import { ArrowLeft, RotateCcw, WifiOff } from '@lucide/svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();
</script>

<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[8px] border border-line-subtle bg-panel px-6 py-14 text-center {klass}">
	<span aria-hidden="true" class="flex size-12 items-center justify-center rounded-full bg-elevated text-ink-tertiary">
		<WifiOff class="size-5" />
	</span>
	<h3 class="text-lg font-semibold text-ink">This page could not be loaded</h3>
	<p class="max-w-sm text-sm leading-relaxed text-ink-tertiary">
		We couldn’t reach the records for this section. Check your connection and try again — nothing on this page has changed.
	</p>
	<div class="mt-3 flex flex-wrap items-center justify-center gap-2">
		<button
			type="button"
			class="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<RotateCcw class="size-4" aria-hidden="true" />
			Reload page
		</button>
		<button
			type="button"
			class="inline-flex min-h-11 items-center gap-2 rounded-[4px] px-4 text-sm font-medium text-ink-secondary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<ArrowLeft class="size-4" aria-hidden="true" />
			Back to home
		</button>
	</div>
</div>