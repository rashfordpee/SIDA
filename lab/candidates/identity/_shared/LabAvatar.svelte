<script lang="ts">
	import Avatar from '$lib/sida/components/Avatar.svelte';

	interface Props {
		name?: string;
		src?: string | null;
		size?: 'sm' | 'md' | 'lg';
		class?: string;
	}

	let { name = 'Youreka Member', src = null, size = 'md', class: klass = '' }: Props = $props();

	const avatarSize = $derived(size);
</script>

<Avatar profile={{ name, avatar: src }} size={avatarSize} class="bg-accent-subtle font-bold text-accent-text {klass}" />