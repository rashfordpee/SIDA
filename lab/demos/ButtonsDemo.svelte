<script lang="ts">
	import { Search, Plus, ChevronDown } from '@lucide/svelte';
	import type { Component } from 'svelte';

	interface Props {
		button: Component<any>;
		variants: Array<'primary' | 'secondary' | 'danger' | 'ghost' | 'subtle'>;
		dense?: boolean;
	}

	let { button: Button, variants, dense = false }: Props = $props();
</script>

<div class="flex w-full flex-col gap-6">
	<div>
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">States</p>
		<div class="flex flex-wrap items-center gap-3">
			{#each variants as variant (variant)}
				<div class="flex flex-col gap-2">
					<Button {variant}>Save changes</Button>
					<Button {variant} disabled>Disabled</Button>
					<Button {variant} busy>Processing</Button>
				</div>
			{/each}
		</div>
	</div>

	{#if !dense}
		<div class="border-t border-line-subtle pt-6">
			<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Sizes</p>
			<div class="flex flex-wrap items-center gap-3">
				<Button variant="primary" size="small">Small</Button>
				<Button variant="primary" size="medium">Medium</Button>
				<Button variant="primary" size="large">Large</Button>
			</div>
		</div>
	{/if}

	<div class="border-t border-line-subtle pt-6">
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Button group</p>
		<div class="flex flex-wrap items-center gap-2">
			<Button variant="secondary">Cancel</Button>
			<Button variant="primary">
				Confirm payment
			</Button>
		</div>
	</div>

	<div class="border-t border-line-subtle pt-6">
		<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Icon actions</p>
		<div class="flex flex-wrap items-center gap-3">
			<Button iconOnly ariaLabel="Search" variant="ghost"><Search class="size-4" /></Button>
			<Button iconOnly ariaLabel="Add" variant="primary"><Plus class="size-4" /></Button>
			<Button iconOnly ariaLabel="More options" variant="ghost" disabled><ChevronDown class="size-4" /></Button>
		</div>
	</div>
</div>