<script lang="ts">
	import LabAvatar from './_shared/LabAvatar.svelte';
	import { cardFixture } from '../cards/_shared/cardFixture';

	interface Props {
		class?: string;
	}

	let { class: klass = '' }: Props = $props();

	const sizes = [
		{ id: 'sm', label: 'Small' },
		{ id: 'md', label: 'Medium' },
		{ id: 'lg', label: 'Large' }
	] as const;
</script>

<div class="flex w-full flex-col gap-6 {klass}">
	<div>
		<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Avatar with image</p>
		<div class="flex items-end gap-5">
			{#each sizes as s (s.id)}
				<div class="flex flex-col items-center gap-1.5">
					<LabAvatar name="Amaka Eze" src={cardFixture.image} size={s.id} />
					<span class="text-xs text-ink-tertiary">{s.label}</span>
				</div>
			{/each}
		</div>
	</div>

	<div>
		<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Monogram fallback — no image</p>
		<div class="flex items-end gap-5">
			{#each sizes as s (s.id)}
				<div class="flex flex-col items-center gap-1.5">
					<LabAvatar name="Amaka Eze" size={s.id} />
					<span class="text-xs text-ink-tertiary">{s.label}</span>
				</div>
			{/each}
		</div>
	</div>
</div>