<script lang="ts">
	import Avatar from '$lib/sida/components/Avatar.svelte';
</script>

<div class="flex items-center gap-3">
	<Avatar profile={{ name: 'Ada Lovelace' }} size="xs" class="bg-accent-subtle font-bold text-accent-text" />
	<Avatar profile={{ name: 'Alan Turing' }} size="sm" class="bg-accent-subtle font-bold text-accent-text" />
	<Avatar profile={{ name: 'Grace Hopper' }} size="md" class="bg-accent-subtle font-bold text-accent-text" />
	<Avatar profile={{ name: 'Linus Torvalds' }} size="lg" class="bg-accent-subtle font-bold text-accent-text" />
</div>