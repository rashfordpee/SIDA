<script lang="ts">
	import LabField from '../inputs/_shared/LabField.svelte';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	let value = $state('');
	let error = $state('');

	function validate() {
		if (!value.trim()) {
			error = 'Enter a recipient email address.';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
			error = 'This email address looks incomplete — check the format.';
		} else {
			error = '';
		}
	}
</script>

<div class="w-full max-w-sm {klass}">
	<LabField
		variant="external"
		label="Recipient email"
		placeholder="name@example.com"
		value={value}
		onBlur={validate}
		{error}
		helper={error ? '' : 'We send the confirmation here.'}
		required
	/>
</div>