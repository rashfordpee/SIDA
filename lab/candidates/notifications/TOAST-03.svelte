<script lang="ts">
	import { X } from '@lucide/svelte';
	import { labToastTones, type LabToastTone } from './_shared/tones';

	interface Props {
		tone?: LabToastTone;
		title: string;
		description?: string;
		dismissable?: boolean;
		onDismiss?: () => void;
		class?: string;
	}

	let {
		tone = 'information',
		title,
		description = '',
		dismissable = true,
		onDismiss,
		class: klass = ''
	}: Props = $props();

	const t = $derived(labToastTones[tone]);
</script>

<div class="flex w-full items-center gap-2.5 rounded-[4px] py-2 pl-2.5 pr-1 {t.bg} {klass}">
	<span aria-hidden="true" class="w-0.5 self-stretch rounded-full {t.bar}"></span>
	<span aria-hidden="true" class="shrink-0 {t.text}"><t.Icon size={15} /></span>
	<p class="min-w-0 flex-1 truncate text-sm font-medium text-ink">{title}</p>
	{#if description}
		<p class="sr-only">{description}</p>
	{/if}
	{#if dismissable}
		<button
			type="button"
			aria-label="Dismiss notification"
			onclick={onDismiss}
			class="flex size-7 shrink-0 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-black/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
		>
			<X size={14} aria-hidden="true" />
		</button>
	{/if}
</div>