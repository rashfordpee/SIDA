<script lang="ts">
	import LabField from './_shared/LabField.svelte';
	import type { FieldProps } from './_shared/fieldTypes';

	// IN-04 — Minimal filled / quiet field (tinted surface, no outline).
	let { ...props }: FieldProps & { showFocus?: boolean } = $props();
</script>

<LabField {...props} variant="filled" />