<script lang="ts">
	import { X } from '@lucide/svelte';
	import { labToastTones, type LabToastTone } from './_shared/tones';

	interface Props {
		tone?: LabToastTone;
		title: string;
		description?: string;
		actionLabel?: string;
		dismissable?: boolean;
		onDismiss?: () => void;
		onAction?: () => void;
		class?: string;
	}

	let {
		tone = 'information',
		title,
		description = '',
		actionLabel = '',
		dismissable = true,
		onDismiss,
		onAction,
		class: klass = ''
	}: Props = $props();

	const t = $derived(labToastTones[tone]);
</script>

<div class="flex w-full items-start gap-3 rounded-[4px] border bg-canvas shadow-sm {t.border} {klass}">
	<span aria-hidden="true" class="mt-3 ml-3 flex size-6 shrink-0 items-center justify-center rounded-[4px] {t.bg} {t.text}">
		<t.Icon size={14} />
	</span>
	<div class="min-w-0 flex-1 py-2.5 pr-1">
		<p class="text-sm font-semibold text-ink">{title}</p>
		{#if description}<p class="mt-0.5 text-sm leading-relaxed text-ink-secondary">{description}</p>{/if}
		{#if actionLabel}
			<button
				type="button"
				onclick={onAction}
				class="mt-1.5 text-sm font-semibold {t.text} transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				{actionLabel}
			</button>
		{/if}
	</div>
	{#if dismissable}
		<button
			type="button"
			aria-label="Dismiss notification"
			onclick={onDismiss}
			class="mt-1 mr-1 flex size-9 shrink-0 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<X class="size-4" aria-hidden="true" />
		</button>
	{/if}
</div>