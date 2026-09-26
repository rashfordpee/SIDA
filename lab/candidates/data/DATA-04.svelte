<script lang="ts">
	import KeyValue from './_shared/KeyValue.svelte';
	import type { KeyValueRow } from './_shared/KeyValue.svelte';

	const rows: KeyValueRow[] = [
		{ label: 'Transaction ref', value: 'TRX-YOU-48213-A7F3C91D2E', mono: true, copyable: true },
		{ label: 'Payment link', value: 'https://app.youreka.io/pay/INV-2026-0917/verify?tk=9f2c81d04be7a6e2f0c53b91d44a88e21f0a', mono: true, copyable: true },
		{ label: 'Account ID', value: 'ACC-PAYIQUE-0004291', mono: true, copyable: true },
		{ label: 'Deployment id', value: 'deploy-2026.08.19-3f2a9c0e', mono: true, copyable: true },
		{ label: 'Session token', value: 'sess_live_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9', mono: true, copyable: true }
	];
</script>

<div class="flex w-full max-w-md flex-col gap-3">
	<KeyValue {rows} />
	<p class="text-xs leading-relaxed text-ink-tertiary">
		Long identifiers keep a readable head and tail and never push the layout wider — hover any value
		to read it in full, or copy it from the inline button.
	</p>
</div>