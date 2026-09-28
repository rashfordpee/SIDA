<script lang="ts">
	import LabField from './_shared/LabField.svelte';
	import Fieldset from './_shared/Fieldset.svelte';
	import TOG01 from '../selection/TOG-01.svelte';
	import type { FieldOption } from './_shared/fieldTypes';

	let sessions: FieldOption[] = [
		{ value: '30', label: 'After 30 minutes' },
		{ value: '1h', label: 'After 1 hour' },
		{ value: '24h', label: 'After 24 hours' },
		{ value: '30d', label: 'After 30 days' }
	];

	let twoFactor = $state(true);
	let recoveryEmail = $state('security@youreka.io');
	let sessionTimeout = $state('24h');
	let saving = $state(false);
	let saved = $state(false);

	function save() {
		if (saving) return;
		saving = true;
		saved = false;
		setTimeout(() => {
			saving = false;
			saved = true;
		}, 700);
	}
</script>

<div class="flex w-full flex-col gap-3">
	<Fieldset
		title="Security settings"
		description="Manage sign-in protection and session behaviour for this account."
		help="Changes take effect for new sessions immediately."
	>
		{#snippet action()}
			<button
				type="button"
				disabled={saving}
				onclick={save}
				class="inline-flex min-h-[50px] items-center rounded-[var(--sida-radius-xs)] bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-sm transition hover:bg-accent-hover disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
			>
				{saving ? 'Saving…' : 'Save changes'}
			</button>
		{/snippet}

		<div class="grid gap-4 sm:grid-cols-2">
			<LabField variant="external" label="Recovery email" bind:value={recoveryEmail} helper="Used to reset access if you are locked out." hint="Only used for account recovery — never for marketing." />
			<LabField variant="external" label="Session timeout" kind="select" options={sessions} bind:value={sessionTimeout} helper="When inactive sessions are signed out automatically." />
		</div>

		<div class="mt-4 flex items-center justify-between gap-4 border-t border-line-subtle pt-4">
			<div>
				<p class="text-sm font-medium text-ink">Two-factor authentication</p>
				<p class="mt-0.5 text-xs text-ink-tertiary">Require a one-time code on every sign-in from a new device.</p>
			</div>
			<TOG01 label="Two-factor authentication" bind:checked={twoFactor} />
		</div>
	</Fieldset>

	{#if saved}
		<p class="text-xs font-medium text-success">Settings saved.</p>
	{/if}
</div>