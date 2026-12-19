<script lang="ts">
	import Avatar from './Avatar.svelte';

	export interface AvatarMember {
		name: string;
		avatar?: string | null;
	}

	interface Props {
		/** The people: { name, avatar? } each */
		members?: AvatarMember[];
		/** maximum number of avatars to show before collapsing into an overflow count */
		max?: number;
		/** How big each face is */
		size?: 'xs' | 'sm' | 'md' | 'lg';
		/** Extra classes on the root element. */
		class?: string;
	}

	let { members = [], max = 4, size = 'sm', class: klass = '' }: Props = $props();

	const visible = $derived(members.slice(0, max));
	const overflow = $derived(Math.max(0, members.length - visible.length));
</script>

<div class="flex items-center {klass}">
	{#if members.length > 0}
		<span class="relative"><span class="sr-only">{members.length} members</span></span>
	{/if}
	<div class="flex -space-x-2">
		{#each visible as m (m.name)}
			<Avatar profile={{ name: m.name, avatar: m.avatar }} {size} class="bg-accent-subtle font-bold text-accent-text ring-2 ring-canvas" />
		{/each}
		{#if overflow > 0}
			<span
				class="inline-flex items-center justify-center rounded-full bg-elevated text-xs font-semibold text-ink-secondary ring-2 ring-canvas {size === 'lg'
					? 'size-14'
					: size === 'md'
						? 'size-10'
						: size === 'xs'
							? 'size-6'
							: 'size-8'}"
				aria-hidden="true"
			>
				+{overflow}
			</span>
		{/if}
	</div>
</div>
