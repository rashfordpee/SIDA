<script lang="ts">
	import type { LabDoc, LabDocTone } from '../foundation/types';

	interface Props {
		doc: LabDoc;
	}

	let { doc }: Props = $props();

	const barClass: Record<LabDocTone, string> = {
		neutral: 'bg-line-default',
		accent: 'bg-accent',
		danger: 'bg-danger',
		information: 'bg-information',
		warning: 'bg-warning',
		success: 'bg-success'
	};

	const titleClass: Record<LabDocTone, string> = {
		neutral: 'text-ink',
		accent: 'text-accent-text',
		danger: 'text-danger',
		information: 'text-information',
		warning: 'text-warning',
		success: 'text-success'
	};
</script>

<aside
	class="relative flex gap-3 rounded-[4px] border border-line-subtle bg-canvas py-3 pl-4 pr-4"
	style="--doc-bar: 3px"
>
	<span aria-hidden="true" class="absolute inset-y-0 left-0 w-[3px] rounded-full {barClass[doc.tone ?? 'neutral']}"></span>
	<div class="flex flex-col gap-1.5">
		<h4 class="text-sm font-semibold {titleClass[doc.tone ?? 'neutral']}">{doc.title}</h4>
		{#each doc.paragraphs as p, i (i)}
			<p class="text-sm leading-relaxed text-ink-secondary">{p}</p>
		{/each}
	</div>
</aside>