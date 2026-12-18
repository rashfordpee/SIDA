<script lang="ts">
	import { Check, Info, TriangleAlert, CircleAlert, X } from '@lucide/svelte';
	import { toasts, type ToastTone } from '$lib/sida/foundation/toasts';

	const tones: Record<ToastTone, { bar: string; text: string; Icon: typeof Check }> = {
		success: { bar: 'bg-success', text: 'text-success', Icon: Check },
		information: { bar: 'bg-information', text: 'text-information', Icon: Info },
		warning: { bar: 'bg-warning', text: 'text-warning', Icon: TriangleAlert },
		danger: { bar: 'bg-danger', text: 'text-danger', Icon: CircleAlert },
		neutral: { bar: 'bg-ink-tertiary', text: 'text-ink-tertiary', Icon: Info }
	};
</script>

<div
	class="pointer-events-none fixed inset-x-0 top-0 z-[60] flex flex-col gap-3 pt-[max(16px,env(safe-area-inset-top))] pb-4 pl-4 pr-4 sm:items-end sm:pt-[max(20px,env(safe-area-inset-top))] sm:pb-5 sm:pl-5 sm:pr-5"
	role="status"
	aria-live="polite"
	aria-atomic="true"
>
	{#each $toasts as toast (toast.id)}
		{@const sharp = toast.variant !== 'rounded'}
		<div class="pointer-events-auto relative flex w-full max-w-md items-start gap-3 overflow-hidden {sharp ? 'bg-canvas shadow-sm ring-1 ring-line-subtle' : 'rounded-[var(--sida-radius-sm)] bg-panel shadow-md ring-1 ring-line-subtle'} sm:w-80">
			<span aria-hidden="true" class="absolute inset-y-0 left-0 {sharp ? 'w-0.5' : 'w-1'} {tones[toast.tone].bar}"></span>
			{#each [toast.tone] as tone}
				{@const t = tones[tone]}
				<span aria-hidden="true" class="mt-3 pl-4 {t.text}"><t.Icon size={18} /></span>
			{/each}
			<div class="min-w-0 flex-1 py-3 pr-2">
				<p class="break-words text-sm font-semibold text-ink">{toast.title}</p>
				{#if toast.description}
					<p class="mt-1 break-words text-sm text-ink-secondary">{toast.description}</p>
				{/if}
				{#if toast.actionLabel && toast.onAction}
					<button
						type="button"
						onclick={toast.onAction}
						class="mt-1.5 text-sm font-semibold {tones[toast.tone].text} transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
					>
						{toast.actionLabel}
					</button>
				{/if}
			</div>
			<button
				type="button"
				aria-label="Dismiss notification"
				onclick={() => toasts.dismiss(toast.id)}
				class="mr-1 mt-1 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				<X size={18} />
			</button>
		</div>
	{/each}
</div>