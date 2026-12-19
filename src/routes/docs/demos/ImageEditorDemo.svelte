<script lang="ts">
	import ImageEditor from '$lib/sida/components/ImageEditor.svelte';
	import Button from '$lib/sida/components/Button.svelte';

	let open = $state(false);
	let preview = $state('');
	let status = $state('');

	const source =
		'data:image/svg+xml,' +
		encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
				<defs>
					<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0" stop-color="#0d7c43"/>
						<stop offset="1" stop-color="#5aa87c"/>
					</linearGradient>
				</defs>
				<rect width="640" height="480" fill="url(#g)"/>
				<circle cx="320" cy="200" r="92" fill="#f4f4f4"/>
				<path d="M160 480c0-97 72-176 160-176s160 79 160 176" fill="#f4f4f4"/>
			</svg>`
		);

	$effect(() => {
		const url = preview;
		return () => {
			if (url.startsWith('blob:')) URL.revokeObjectURL(url);
		};
	});

	function onconfirm(result: { blob: Blob; url: string }) {
		preview = result.url;
		status = `Saved a ${Math.round(result.blob.size / 1024)} KB avatar crop.`;
	}
</script>

<div class="flex min-h-[220px] flex-col items-start gap-4">
	<Button onclick={() => (open = true)}>{preview ? 'Edit image again' : 'Open image editor'}</Button>

	{#if preview}
		<div class="flex items-center gap-3">
			<img
				src={preview}
				alt="Cropped avatar preview"
				class="size-16 rounded-full border border-line-subtle object-cover"
			/>
			<p class="text-xs text-ink-secondary">{status}</p>
		</div>
	{/if}

	<ImageEditor bind:open {source} preset="avatar" title="Crop avatar" {onconfirm} />
</div>
