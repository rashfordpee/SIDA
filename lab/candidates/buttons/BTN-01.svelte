<script lang="ts">
	import LabButton from './_shared/LabButton.svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'subtle';
		size?: 'small' | 'medium' | 'large';
		busy?: boolean;
		disabled?: boolean;
		block?: boolean;
		iconOnly?: boolean;
		ariaLabel?: string;
		children?: Snippet;
		class?: string;
		[key: string]: unknown;
	}

	// BTN-01 — Standard button. The prominence continuum (primary → secondary →
	// danger → ghost/subtle) is one component's variants, not separate designs.
	let { ...props }: Props = $props();
</script>

<LabButton {...props} treatment="core" />