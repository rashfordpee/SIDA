<script lang="ts">
	import Avatar from './_shared/LabAvatar.svelte';
	import EntityRow from './_shared/EntityRow.svelte';
	import { ChevronRight } from '@lucide/svelte';

	interface Member {
		name: string;
		avatar?: string | null;
	}

	interface Props {
		members?: Member[];
		class?: string;
	}

	let {
		members = [
			{ name: 'Youreka Member' },
			{ name: 'Amaka Eze' },
			{ name: 'Adaeze Okafor' },
			{ name: 'Tunde Bakare' },
			{ name: 'Ngozi Okonkwo' }
		],
		class: klass = ''
	}: Props = $props();

	const visible = $derived(members.slice(0, 4));
	const overflow = $derived(Math.max(0, members.length - visible.length));
	const primary = $derived(members[0]);
	const primaryMeta = $derived(`${primary?.name.split(/\s+/)[0]?.toLowerCase() ?? 'member'}@youreka.io · Member`);
</script>

<div class="flex w-full flex-col gap-5 {klass}">
	<!-- avatar group -->
	<div class="flex items-center">
		<span class="sr-only">{members.length} members</span>
		<div class="flex -space-x-2">
			{#each visible as m, i (m.name)}
				<Avatar name={m.name} src={m.avatar} size="sm" class="ring-2 ring-canvas" />
			{/each}
			{#if overflow > 0}
				<span
					class="inline-flex size-8 items-center justify-center rounded-full bg-elevated text-xs font-semibold text-ink-secondary ring-2 ring-canvas"
					aria-hidden="true"
				>
					+{overflow}
				</span>
			{/if}
		</div>
	</div>

	<!-- profile identity row -->
	<EntityRow
		class="rounded-[4px] border border-line-subtle bg-canvas px-4 py-3"
		name={primary?.name ?? ''}
		meta={primaryMeta}
	>
		{#snippet avatar()}
			<Avatar name={primary?.name ?? ''} src={primary?.avatar} size="md" />
		{/snippet}
		{#snippet action()}
			<button
				type="button"
				aria-label="Open profile for {primary?.name}"
				class="flex size-11 shrink-0 items-center justify-center rounded-[4px] text-ink-tertiary transition hover:bg-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--sida-focus-ring)"
			>
				<ChevronRight class="size-4" aria-hidden="true" />
			</button>
		{/snippet}
	</EntityRow>
</div>