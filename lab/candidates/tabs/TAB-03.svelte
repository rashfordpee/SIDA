<script lang="ts">
	import LabTabs, { type LabTabItem } from './_shared/LabTabs.svelte';

	interface Props {
		items: LabTabItem[];
		value?: string;
		label?: string;
		idPrefix?: string;
		class?: string;
	}

	let { ...props }: Props = $props();
</script>

<LabTabs {...props} treatment="contained" />