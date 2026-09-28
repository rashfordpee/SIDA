<script lang="ts">
	import Button from '$lib/sida/components/Button.svelte';
	import type { ActionVariant } from './parseInfoNetBody';

	interface Props {
		label: string;
		variant?: ActionVariant;
		onaction?: () => void;
		class?: string;
	}

	let { label, variant = 'primary', onaction, class: klass = '' }: Props = $props();
</script>

<Button {variant} onclick={() => onaction?.()} class={klass}>{label}</Button>
