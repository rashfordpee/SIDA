<script lang="ts">
	import type { Component } from 'svelte';
	import { labToastTones, type LabToastTone } from '../candidates/notifications/_shared/tones';
	import PropBar from '../candidates/_shared/PropBar.svelte';

	interface Props {
		toast: Component<any>;
	}

	let { toast: Toast }: Props = $props();

	let tone = $state<LabToastTone>('success');

	const toneOptions: Array<{ value: LabToastTone; label: string }> = [
		{ value: 'success', label: 'Success' },
		{ value: 'information', label: 'Information' },
		{ value: 'warning', label: 'Warning' },
		{ value: 'danger', label: 'Danger' },
		{ value: 'neutral', label: 'Neutral' }
	];

	const titles: Record<LabToastTone, string> = {
		success: 'Payment confirmed',
		information: 'Receipt ready',
		warning: 'Review before sending',
		danger: 'Payment failed',
		neutral: 'Update available'
	};
	const descriptions: Record<LabToastTone, string> = {
		success: 'YOU-48213 was delivered to Lagos Industrial Suppliers.',
		information: 'Your reference #YOU-48213 receipt can be downloaded now.',
		warning: 'This account is outside your usual payment pattern.',
		danger: 'The network rejected the request. You can retry in a moment.',
		neutral: 'A new build of the Command Centre is available.'
	};
</script>

<div class="flex w-full flex-col gap-4">
	<div class="flex rounded-[4px] border border-line-subtle bg-panel px-4 py-2.5">
		<PropBar label="Tone" options={toneOptions} value={tone} onchange={(v) => (tone = v as LabToastTone)} />
	</div>

	<Toast
		tone={tone}
		title={titles[tone]}
		description={descriptions[tone]}
		actionLabel={tone === 'warning' ? 'Review' : ''}
		onDismiss={() => {}}
	/>

	<p class="text-xs text-ink-tertiary">
		Floating toast vs inline feedback: floating suits short, non-blocking confirmations at the transient
		top/right edge. Inline suits feedback that must stay attached to the content it concerns.
	</p>
</div>