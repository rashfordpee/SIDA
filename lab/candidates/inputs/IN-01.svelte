<script lang="ts">
	import LabField from './_shared/LabField.svelte';
	import type { FieldProps } from './_shared/fieldTypes';

	// IN-01 — Floating outline. The label lives in the outline and lifts on
	// focus/value. Emphasis (restrained vs strong) is auditioned as a property.
	let { emphasis = 'restrained', ...props }: FieldProps & { showFocus?: boolean; emphasis?: 'restrained' | 'strong' } = $props();
</script>

<LabField {...props} variant={emphasis === 'strong' ? 'floating-strong' : 'floating-restrained'} />