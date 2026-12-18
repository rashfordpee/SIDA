<script lang="ts">
	import { CircleCheck, CircleX, Trash2 } from '@lucide/svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Menu from '$lib/sida/components/Menu.svelte';
</script>

<div class="grid gap-4 md:grid-cols-2">
	<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
		<p class="flex items-center gap-2 text-sm font-semibold text-ink">
			<CircleCheck class="size-4 text-success" aria-hidden="true" />
			Do
		</p>
		<div class="mt-3 flex flex-wrap items-center gap-2">
			<Button>Save</Button>
			<Button variant="secondary">Cancel</Button>
			<Menu
				triggerVariant="icon"
				menuLabel="More actions"
				items={[{ id: 'export', label: 'Export' }, { id: 'delete', label: 'Delete', danger: true }]}
			/>
		</div>
		<p class="mt-3 text-sm leading-relaxed text-ink-secondary">
			Two actions, extras behind the 3-dot Menu.
		</p>
	</div>
	<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel p-4">
		<p class="flex items-center gap-2 text-sm font-semibold text-ink">
			<CircleX class="size-4 text-danger" aria-hidden="true" />
			Don't
		</p>
		<div class="mt-3 flex flex-wrap items-center gap-2">
			<Button>Save</Button>
			<Button variant="secondary">Cancel</Button>
			<Button variant="ghost">Export</Button>
			<IconButton label="Delete" variant="danger">
				<Trash2 class="size-4" aria-hidden="true" />
			</IconButton>
		</div>
		<p class="mt-3 text-sm leading-relaxed text-ink-secondary">Four actions compete in a row.</p>
	</div>
</div>
