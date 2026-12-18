<script lang="ts">
	import Pill from './Pill.svelte';

	type StatusKind = 'success' | 'warning' | 'danger' | 'information' | 'neutral';

	interface Props {
		/** Which state it shows */
		status: StatusKind;
		/** The state word */
		label: string;
		/** How big: small or medium */
		size?: 'sm' | 'md';
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		status,
		label,
		size = 'md',
		class: klass = ''
	}: Props = $props();
</script>

<!-- Text-only status treatment: the word is the primary indicator, supported by
     the semantic text colour and a subtle tinted background. Colour is never the
     only cue. Built on the shared Pill, which owns centring, size, typography
     and tone; text + pill rows align by visual centre. -->
<Pill tone={status} size={size === 'sm' ? 'sm' : 'lg'} radius="sm" class={klass}>{label}</Pill>