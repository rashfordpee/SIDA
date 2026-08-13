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

	const meta: Record<StatusKind, { dot: string; text: string }> = {
		success: { dot: 'bg-success', text: 'text-ink' },
		warning: { dot: 'bg-warning', text: 'text-ink' },
		danger: { dot: 'bg-danger', text: 'text-danger' },
		information: { dot: 'bg-information', text: 'text-ink' },
		neutral: { dot: 'bg-ink-tertiary', text: 'text-ink-secondary' }
	};

	const s = $derived(meta[status]);
	const compact = $derived(size === 'sm');
</script>

<!-- Flex-aligned status indicator: the dot is vertically centred against the
     label, never sitting on the text baseline. Colour is never the only cue —
     the readable label always accompanies it. -->
<span class="inline-flex items-center {compact ? 'text-xs gap-1' : 'text-sm gap-2'} {s.text} {klass}">
	<span aria-hidden="true" class="size-2 shrink-0 rounded-full {s.dot}"></span>
	<span class="font-medium">{label}</span>
</span>
