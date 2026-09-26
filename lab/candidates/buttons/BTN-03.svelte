<script lang="ts">
	import LabButton from './_shared/LabButton.svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
		size?: 'small' | 'medium';
		busy?: boolean;
		disabled?: boolean;
		block?: boolean;
		iconOnly?: boolean;
		ariaLabel?: string;
		children?: Snippet;
		class?: string;
		[key: string]: unknown;
	}

	// BTN-03 — Dense/compact action (table toolbars, inline rows).
	let { ...props }: Props = $props();
</script>

<LabButton {...props} treatment="dense" />