<script lang="ts">
	import type { CalloutTone } from './parseInfoNetBody';

	interface Props {
		tone?: CalloutTone;
		html: string;
		class?: string;
	}

	let { tone = 'information', html, class: klass = '' }: Props = $props();

	const toneClass = $derived(
		{
			information: 'border-information bg-information-subtle',
			warning: 'border-warning bg-warning-subtle',
			danger: 'border-danger bg-danger-subtle',
			success: 'border-success bg-success-subtle'
		}[tone]
	);
</script>

<div
	class="infonet-md rounded-[var(--sida-radius-sm)] border-l-4 px-4 py-3 text-sm leading-relaxed text-ink-secondary {toneClass} {klass}"
>
	{@html html}
</div>
