<script lang="ts">
	export type LabStatusTone = 'success' | 'warning' | 'danger' | 'information' | 'neutral';

	interface Props {
		status: LabStatusTone;
		label: string;
		size?: 'sm' | 'md';
		class?: string;
	}

	let { status, label, size = 'md', class: klass = '' }: Props = $props();

	const tones: Record<LabStatusTone, string> = {
		success: 'text-success bg-success-subtle',
		warning: 'text-warning bg-warning-subtle',
		danger: 'text-danger bg-danger-subtle',
		information: 'text-information bg-information-subtle',
		neutral: 'text-ink-secondary bg-elevated'
	};
</script>

<span
	class="inline-flex max-w-full shrink-0 items-center justify-center overflow-hidden text-ellipsis whitespace-nowrap rounded-[4px] font-medium {size === 'sm' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-0.5 text-xs'} {tones[status]} {klass}"
>
	{label}
</span>