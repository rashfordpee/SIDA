<script lang="ts">
	import { page } from '$app/state';
	import type { PageData } from './$types';
	import EditorForm from '../EditorForm.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import { infonetEntries } from '$lib/sida/infonet/infonetStore';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const id = $derived(page.params.id);
	const entry = $derived(($infonetEntries[data.productId] ?? []).find((e) => e.id === id) ?? null);
</script>

{#if entry}
	<EditorForm productId={data.productId} {entry} />
{:else}
	<EmptyState title="Item not found" description="It may have been deleted. Return to the list to continue.">
		{#snippet action()}
			<Button href="/admin/{data.productId}" variant="secondary" size="small">Back to list</Button>
		{/snippet}
	</EmptyState>
{/if}
