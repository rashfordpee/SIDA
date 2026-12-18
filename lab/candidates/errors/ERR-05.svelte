<script lang="ts">
	import notFoundElement from '$assets/404.svg';
	import { ArrowLeft } from '@lucide/svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();
</script>

<div class="flex w-full flex-col items-center justify-center gap-3 rounded-[8px] border border-line-subtle bg-panel px-6 py-14 text-center {klass}">
	<img src={notFoundElement} alt="" class="w-full max-w-[200px] h-auto" aria-hidden="true" />
	<h3 class="text-lg font-semibold text-ink">Page not found</h3>
	<p class="max-w-sm text-sm leading-relaxed text-ink-tertiary">
		The page you're looking for doesn't exist or has moved.
	</p>
	<div class="mt-3">
		<button
			type="button"
			class="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
		>
			<ArrowLeft class="size-4" aria-hidden="true" />
			Back to home
		</button>
	</div>
</div>
