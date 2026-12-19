<script lang="ts">
	import { mergeClasses } from '../foundation/mergeClasses';

	interface MemberProfile {
		name: string;
		avatar?: string | null;
	}

	export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

	interface Props {
		/** resolved signed-in member profile (shared identity source) */
		profile: MemberProfile;
		/** How big: extra-small to large */
		size?: 'xs' | 'sm' | 'md' | 'lg';
		/** Circle or rounded square */
		shape?: 'circle' | 'square';
		/** Text shown when the member has no name or usable initials (defaults to '?') */
		fallbackChar?: string;
		/** Presence dot at the avatar's bottom-right: online, away, busy, or offline. Omit or pass null for no badge. */
		status?: AvatarStatus | null;
		/** Visually hidden text for the status dot; defaults to the status name */
		statusLabel?: string;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		profile,
		size = 'md',
		shape = 'circle',
		fallbackChar = '?',
		status = null,
		statusLabel,
		class: klass = ''
	}: Props = $props();

	let failed = $state(false);

	const showImage = $derived(!!profile.avatar && !failed);

	const sizeClass = $derived({ xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-14' }[size]);
	const shapeClass = $derived(shape === 'square' ? 'rounded-[var(--sida-radius-sm)]' : 'rounded-full');
	const merged = $derived(mergeClasses(sizeClass, klass));

	const statusSizeClass = $derived(
		{ xs: 'size-1.5', sm: 'size-2', md: 'size-2.5', lg: 'size-3' }[size]
	);
	const statusColorClass = $derived(
		{
			online: 'bg-success',
			away: 'bg-warning',
			busy: 'bg-danger',
			offline: 'bg-ink-tertiary'
		}[status ?? 'offline']
	);
	const statusText = $derived(
		status
			? (statusLabel ??
					{
						online: 'Online',
						away: 'Away',
						busy: 'Busy',
						offline: 'Offline'
					}[status])
			: ''
	);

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

<span class="relative inline-flex shrink-0 {shapeClass} {merged}">
	<span class="flex size-full items-center justify-center overflow-hidden {shapeClass}">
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
	{#if status}
		<span
			aria-hidden="true"
			class="absolute -bottom-0.5 -right-0.5 rounded-full ring-2 ring-canvas {statusSizeClass} {statusColorClass}"
		></span>
		<span class="sr-only">{statusText}</span>
	{/if}
</span>
