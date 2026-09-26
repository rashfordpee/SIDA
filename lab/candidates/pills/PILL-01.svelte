<script lang="ts">
	export type LabPillTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'information';

	interface Props {
		count: number;
		tone?: LabPillTone;
		variant?: 'subtle' | 'solid';
		class?: string;
	}

	let { count, tone = 'neutral', variant = 'subtle', class: klass = '' }: Props = $props();

	const subtle: Record<LabPillTone, string> = {
		neutral: 'text-ink-secondary bg-elevated',
		accent: 'text-accent-text bg-accent-subtle',
		success: 'text-success bg-success-subtle',
		warning: 'text-warning bg-warning-subtle',
		danger: 'text-danger bg-danger-subtle',
		information: 'text-information bg-information-subtle'
	};
	const solid: Record<LabPillTone, string> = {
		neutral: 'text-on-contrast bg-inverse',
		accent: 'text-accent-contrast bg-accent',
		success: 'text-white bg-success',
		warning: 'text-white bg-warning',
		danger: 'text-white bg-danger',
		information: 'text-white bg-information'
	};
</script>

<span
	class="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full px-1 text-xs font-semibold leading-none tabular-nums {variant === 'solid' ? solid[tone] : subtle[tone]} {klass}"
	aria-hidden="true"
>
	{count > 99 ? '99+' : count}
</span>