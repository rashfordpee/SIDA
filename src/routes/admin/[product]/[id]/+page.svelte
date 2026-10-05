<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { PageData } from './$types';
	import InfoNetEditor from '$lib/sida/infonet/InfoNetEditor.svelte';
	import EmptyState from '$lib/sida/components/EmptyState.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import { infonetEntries } from '$lib/sida/infonet/infonetStore';
	import { switchProduct, goToInfoNet } from '$lib/sida/shell/appstate';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const id = $derived(page.params.id);
	const entry = $derived(($infonetEntries[data.productId] ?? []).find((e) => e.id === id) ?? null);
	const backToList = () => goto(`/admin/${data.productId}`);
</script>

{#if entry}
	<InfoNetEditor
		productId={data.productId}
		{entry}
		onSave={backToList}
		onDelete={backToList}
		onCancel={backToList}
		onViewInInfoNet={() => {
			switchProduct(data.productId);
			goToInfoNet('all');
			goto('/');
		}}
	/>
{:else}
	<EmptyState title="Item not found" description="It may have been deleted. Return to the list to continue.">
		{#snippet action()}
			<Button href="/admin/{data.productId}" variant="secondary" size="small">Back to list</Button>
		{/snippet}
	</EmptyState>
{/if}
