<script lang="ts">
	import { mergeClasses } from '../foundation/mergeClasses';

	interface MemberProfile {
		name: string;
		avatar?: string | null;
	}

	interface Props {
		/** resolved signed-in member profile (shared identity source) */
		profile: MemberProfile;
		/** How big: extra-small to large */
		size?: 'xs' | 'sm' | 'md' | 'lg';
		/** Circle or rounded square */
		shape?: 'circle' | 'square';
		/** Text shown when the member has no name or usable initials (defaults to '?') */
		fallbackChar?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		profile,
		size = 'md',
		shape = 'circle',
		fallbackChar = '?',
		class: klass = ''
	}: Props = $props();

	let failed = $state(false);

	const showImage = $derived(!!profile.avatar && !failed);

	const sizeClass = $derived({ xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-14' }[size]);
	const shapeClass = $derived(shape === 'square' ? 'rounded-[var(--sida-radius-sm)]' : 'rounded-full');
	const merged = $derived(mergeClasses(sizeClass, klass));

	function initials(name: string): string {
		const parts = name
			.split(/\s+/)
			.map((p) => p.trim())
			.filter(Boolean);
		if (parts.length === 0) return fallbackChar;
		if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
		return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
	}
</script>

<span class="flex shrink-0 items-center justify-center overflow-hidden {shapeClass} {merged}">
	{#if showImage}
		<img
			src={profile.avatar}
			alt={profile.name}
			onerror={() => (failed = true)}
			class="size-full object-cover"
		/>
	{:else}
		<span aria-hidden="true" class="select-none">{initials(profile.name)}</span>
	{/if}
</span>
