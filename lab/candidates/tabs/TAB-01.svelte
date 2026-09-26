<script lang="ts">
	import LabTabs, { type LabTabItem } from './_shared/LabTabs.svelte';

	interface Props {
		items: LabTabItem[];
		value?: string;
		label?: string;
		idPrefix?: string;
		density?: 'standard' | 'compact';
		class?: string;
	}

	let { density = 'standard', ...props }: Props = $props();
</script>

<LabTabs {...props} treatment={density === 'compact' ? 'compact' : 'flat'} />