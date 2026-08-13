<script lang="ts">
	type StatusKind = 'success' | 'warning' | 'danger' | 'information' | 'neutral';

	interface Props {
		status: StatusKind;
		label: string;
		size?: 'sm' | 'md';
		class?: string;
	}

	let {
		status,
		label,
		size = 'md',
		class: klass = ''
	}: Props = $props();

	const meta: Record<StatusKind, string> = {
		success: 'text-success bg-success-subtle',
		warning: 'text-warning bg-warning-subtle',
		danger: 'text-danger bg-danger-subtle',
		information: 'text-information bg-information-subtle',
		neutral: 'text-ink-secondary bg-elevated'
	};

	const tone = $derived(meta[status]);
	const compact = $derived(size === 'sm');
</script>

<!-- Text-only status treatment: the word is the primary indicator, supported by
     the semantic text colour and a subtle tinted background. Colour is never the
     only cue. -->
<span class="inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-medium {compact ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'} {tone} {klass}">
	{label}
</span>
