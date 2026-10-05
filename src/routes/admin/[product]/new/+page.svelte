<script lang="ts">
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import InfoNetEditor from '$lib/sida/infonet/InfoNetEditor.svelte';
	import { switchProduct, goToInfoNet } from '$lib/sida/shell/appstate';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const backToList = () => goto(`/admin/${data.productId}`);
</script>

<InfoNetEditor
	productId={data.productId}
	onSave={backToList}
	onDelete={backToList}
	onCancel={backToList}
	onViewInInfoNet={() => {
		switchProduct(data.productId);
		goToInfoNet('all');
		goto('/');
	}}
/>
