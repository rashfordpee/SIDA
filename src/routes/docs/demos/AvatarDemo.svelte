<script lang="ts">
	import Avatar from '$lib/sida/components/Avatar.svelte';

	const sizes = ['xs', 'sm', 'md', 'lg'] as const;
	const statuses = [
		{ status: 'online', label: 'Online', name: 'Ada Lovelace' },
		{ status: 'away', label: 'Away', name: 'Alan Turing' },
		{ status: 'busy', label: 'Busy', name: 'Grace Hopper' },
		{ status: 'offline', label: 'Offline', name: 'Linus Torvalds' }
	] as const;
</script>

<div class="flex flex-col gap-5">
	<div class="flex items-center gap-3">
		<Avatar profile={{ name: 'Ada Lovelace' }} size="xs" class="bg-accent-subtle font-bold text-accent-text" />
		<Avatar profile={{ name: 'Alan Turing' }} size="sm" class="bg-accent-subtle font-bold text-accent-text" />
		<Avatar profile={{ name: 'Grace Hopper' }} size="md" class="bg-accent-subtle font-bold text-accent-text" />
		<Avatar profile={{ name: 'Linus Torvalds' }} size="lg" class="bg-accent-subtle font-bold text-accent-text" />
	</div>

	<div class="flex flex-wrap items-end gap-6">
		{#each statuses as item (item.status)}
			<div class="flex flex-col items-center gap-2">
				<div class="flex items-end gap-2">
					{#each sizes as size (size)}
						<Avatar
							profile={{ name: item.name }}
							{size}
							status={item.status}
							class="bg-accent-subtle font-bold text-accent-text"
						/>
					{/each}
				</div>
				<span class="text-xs font-medium text-ink-secondary">{item.label}</span>
			</div>
		{/each}
	</div>
</div>
