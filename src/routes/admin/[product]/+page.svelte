<script lang="ts">
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import InfoNetAdminList from '$lib/sida/infonet/InfoNetAdminList.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<!-- Demo wiring: thin route shell around the published InfoNetAdminList.
     A host writes the same few lines against their own /admin routes. -->
<InfoNetAdminList
	productId={data.productId}
	productName={data.productName}
	onBack={() => goto('/')}
	onCreate={() => goto(`/admin/${data.productId}/new`)}
	onEdit={(id) => goto(`/admin/${data.productId}/${id}`)}
/>
