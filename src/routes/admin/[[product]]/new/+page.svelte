<script lang="ts">
	import type { PageData } from './$types';
	import EditorForm from '../EditorForm.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();
</script>

<EditorForm productId={data.productId} />
