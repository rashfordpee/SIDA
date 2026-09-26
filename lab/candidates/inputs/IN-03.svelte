<script lang="ts">
	import LabField from './_shared/LabField.svelte';
	import type { FieldProps } from './_shared/fieldTypes';

	// IN-03 — Traditional external label above the field.
	let { ...props }: FieldProps & { showFocus?: boolean } = $props();
</script>

<LabField {...props} variant="external" />