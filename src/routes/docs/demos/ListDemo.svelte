<script lang="ts">
	import List from '$lib/sida/components/List.svelte';

	const items = [
		{ id: 'ada', name: 'Ada Lovelace', meta: 'ada@example.com' },
		{ id: 'alan', name: 'Alan Turing', meta: 'alan@example.com' },
		{ id: 'grace', name: 'Grace Hopper', meta: 'grace@example.com' },
		{ id: 'linus', name: 'Linus Torvalds', meta: 'linus@example.com' }
	];

	function getId(item: Record<string, unknown>): string {
		return String(item.id);
	}

	let selectedId = $state<string | null>('ada');
</script>

<div class="max-w-sm">
	<List items={items} getItemId={getId} bind:selectedId label="Members">
		{#snippet row(item, active)}
			<span class="min-w-0 flex-1">
				<span class="block truncate text-sm {active ? 'font-semibold text-accent-text' : 'text-ink'}">{String(item.name)}</span>
				<span class="block truncate text-xs text-ink-tertiary">{String(item.meta)}</span>
			</span>
		{/snippet}
	</List>
</div>