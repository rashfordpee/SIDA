<script lang="ts">
	interface Props {
		image: string;
		alt?: string;
		/** focal point as a percentage of the image, 0–100 each (default 50/50) */
		focusX?: number;
		focusY?: number;
		/** crop zoom, 1–3 (1 = whole frame, no zoom) */
		zoom?: number;
		class?: string;
	}

	let { image, alt = '', focusX = 50, focusY = 50, zoom = 1, class: klass = '' }: Props = $props();
</script>

<div class="relative h-full w-full overflow-hidden {klass}">
	<img
		src={image}
		alt={alt}
		loading="lazy"
		class="absolute inset-0 h-full w-full object-cover"
		style="object-position: {focusX}% {focusY}%; transform: scale({zoom}); transform-origin: {focusX}% {focusY}%;"
	/>
</div>