<script lang="ts">
	import { fade } from 'svelte/transition';
	import { goto } from '$app/navigation';
	import { Camera, LogOut } from '@lucide/svelte';
	import Tabs from '$lib/sida/components/Tabs.svelte';
	import Avatar from '$lib/sida/components/Avatar.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import Dialog from '$lib/sida/components/Dialog.svelte';
	import SegmentedControl from '$lib/sida/components/SegmentedControl.svelte';
	import ImageEditor from '$lib/sida/components/ImageEditor.svelte';
	import { sidaMember, sidaSettings, resetMember, resetSettings } from '$lib/sida/foundation/stores';
	import { clearChats } from './chats';
	import { toasts } from '$lib/sida/foundation/toasts';
	import type { ProfileField } from '$lib/sida/config/types';

	interface Props {
		extraFields?: ProfileField[];
	}

	let { extraFields = [] }: Props = $props();

	type ProfileTabId = 'profile' | 'preferences';

	const tabs = [
		{ id: 'profile', label: 'Profile' },
		{ id: 'preferences', label: 'Preferences' }
	] satisfies Array<{ id: ProfileTabId; label: string }>;

	let active: ProfileTabId = $state('profile');

	let bannerInput = $state<HTMLInputElement>();
	let avatarInput = $state<HTMLInputElement>();
	/** device photo awaiting crop in the editor (source URL revoked on confirm/cancel) */
	let pendingPhoto = $state<{ url: string; type: string; target: 'avatar' | 'banner' } | null>(
		null
	);
	let photoEditorOpen = $state(false);

	const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

	function pickPhoto(target: 'avatar' | 'banner', e: Event) {
		const input = e.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		if (!file.type.startsWith('image/')) {
			toasts.push({ tone: 'warning', title: 'Not an image', description: 'Choose an image file.' });
			return;
		}
		if (file.size > MAX_PHOTO_BYTES) {
			toasts.push({
				tone: 'warning',
				title: 'Image too large',
				description: 'Choose an image under 5 MB.'
			});
			return;
		}
		pendingPhoto = { url: URL.createObjectURL(file), type: file.type, target };
		photoEditorOpen = true;
	}

	function onBannerPick(e: Event) {
		pickPhoto('banner', e);
	}
	function onAvatarPick(e: Event) {
		pickPhoto('avatar', e);
	}

	function onPhotoEdited(result: { blob: Blob; url: string }) {
		if (!pendingPhoto) return;
		URL.revokeObjectURL(pendingPhoto.url);
		const target = pendingPhoto.target;
		pendingPhoto = null;
		const prev = target === 'avatar' ? $sidaMember.avatar : $sidaMember.bannerUrl;
		if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
		sidaMember.update((m) =>
			target === 'avatar' ? { ...m, avatar: result.url } : { ...m, bannerUrl: result.url }
		);
		toasts.push({ tone: 'success', title: target === 'avatar' ? 'Profile picture updated' : 'Banner updated' });
	}

	function onPhotoEditCancel() {
		if (pendingPhoto) URL.revokeObjectURL(pendingPhoto.url);
		pendingPhoto = null;
	}

	let confirmSignOut = $state(false);

	/**
	 * INTENTIONAL AUTH STUB — mirrors the navigation sign-out. Real sign-out
	 * is a proprietary YOUreka OS/Auth integration owned by the senior
	 * engineering team outside this codebase: local prototype reset only.
	 */
	function continueToSignOut() {
		confirmSignOut = false;
		resetMember();
		resetSettings();
		clearChats();
		goto('/landing');
	}
</script>

<div class="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8">
	<div class="mx-auto w-full max-w-3xl">
		<h1 class="text-lg font-bold text-ink">Profile</h1>
		<p class="mt-2 text-sm text-ink-secondary">Manage your YOUreka identity and account preferences.</p>

		<div class="mt-5">
			<Tabs items={tabs} bind:value={active} label="Profile sections" idPrefix="profile" />
		</div>

		{#key active}
			<div transition:fade={{ duration: 150 }} class="mt-6">
				{#if active === 'profile'}
					<section aria-labelledby="profile-identity-heading">
						<h2 id="profile-identity-heading" class="text-sm font-semibold text-ink">Identity</h2>
						<p class="mt-1 text-sm text-ink-secondary">
							Your YOUreka identity is shared across every product — what you update on YOUreka web auth carries everywhere.
						</p>

						<!-- Banner + Avatar card -->
						<div class="mt-4 overflow-hidden rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
							<!-- Banner: camera action reveals on hover/focus, always visible on touch -->
							<div class="group relative h-48 w-full bg-elevated">
								{#if $sidaMember.bannerUrl}
									<img src={$sidaMember.bannerUrl} alt="Profile banner" class="size-full object-cover" />
								{/if}
								<div
									aria-hidden="true"
									class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 no-hover:opacity-100"
								></div>
								<Button
									variant="ghost"
									size="small"
									onclick={() => bannerInput?.click()}
									class="absolute right-3 top-3 z-10 text-white opacity-0 transition-opacity hover:bg-white/20 hover:text-white group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 no-hover:opacity-100"
								>
									{#snippet startIcon()}<Camera size={16} aria-hidden="true" />{/snippet}
									{$sidaMember.bannerUrl ? 'Change banner image' : 'Upload banner image'}
								</Button>
								<input
									bind:this={bannerInput}
									type="file"
									accept="image/*"
									class="hidden"
									aria-label={$sidaMember.bannerUrl ? 'Change banner image' : 'Upload banner image'}
									onchange={onBannerPick}
								/>
							</div>

							<!-- Avatar overlapping the banner bottom edge (sibling group so its
							     hover doesn't trigger the banner action) -->
							<div class="relative z-10 px-4">
								<div class="group relative -mt-8 w-fit">
									<Avatar
										profile={$sidaMember}
										size="lg"
										class="ring-4 ring-panel bg-accent-subtle text-lg font-bold text-accent-text"
									/>
									<button
										type="button"
										aria-label="Upload profile picture"
										onclick={() => avatarInput?.click()}
										class="absolute bottom-0 right-0 flex size-7 items-center justify-center rounded-full bg-inverse/80 text-on-contrast opacity-0 transition-opacity hover:bg-inverse group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 no-hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring)"
									>
										<Camera size={12} aria-hidden="true" />
									</button>
									<input
										bind:this={avatarInput}
										type="file"
										accept="image/*"
										class="hidden"
										aria-label="Upload profile picture"
										onchange={onAvatarPick}
									/>
								</div>
							</div>

							<!-- Core identity fields (read-only) -->
							<div class="px-4 pt-6 pb-4">
								<div class="divide-y divide-line-subtle">
									<div class="flex items-center justify-between gap-4 py-3">
										<span class="text-sm text-ink-tertiary">Name</span>
										<span class="text-sm font-medium text-ink">{$sidaMember.name}</span>
									</div>
									<div class="flex items-center justify-between gap-4 py-3">
										<span class="text-sm text-ink-tertiary">Phone</span>
										<span class="text-sm font-medium text-ink">{$sidaMember.phone ?? '—'}</span>
									</div>
									<div class="flex items-center justify-between gap-4 py-3">
										<span class="text-sm text-ink-tertiary">Email</span>
										<span class="text-sm font-medium text-ink">{$sidaMember.email}</span>
									</div>
								</div>

								<!-- Product-specific fields -->
								{#if extraFields.length > 0}
									<div class="mt-2 border-t border-line-subtle pt-4">
										<p class="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Product-specific fields</p>
										<div class="mt-2 divide-y divide-line-subtle">
											{#each extraFields as field (field.label)}
												<div class="flex items-center justify-between gap-4 py-3">
													<span class="text-sm text-ink-tertiary">{field.label}</span>
													<span class="text-sm font-medium text-ink">{field.value}</span>
												</div>
											{/each}
										</div>
									</div>
								{/if}
							</div>
						</div>
					</section>

					<section aria-label="Account" class="signout-row mt-8 flex justify-center">
						<Button
							variant="ghost"
							onclick={() => (confirmSignOut = true)}
							class="signout-btn"
						>
							{#snippet startIcon()}<LogOut size={16} aria-hidden="true" />{/snippet}
							Sign out
						</Button>
					</section>
				{:else}
					<section aria-labelledby="profile-preferences-heading">
						<h2 id="profile-preferences-heading" class="text-sm font-semibold text-ink">Preferences</h2>
						<p class="mt-1 text-sm text-ink-secondary">
							Member-level preferences that apply across every YOUreka product. Product-specific settings stay
							inside each product.
						</p>
						<ul class="mt-4 divide-y divide-line-subtle rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel">
							<li class="flex items-center justify-between gap-4 px-4 py-3">
								<div class="min-w-0">
									<p class="text-sm font-medium text-ink">Theme</p>
									<p class="mt-0.5 text-xs text-ink-tertiary">Light or dark across the shell.</p>
								</div>
								<SegmentedControl
									options={[{ id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }]}
									value={$sidaSettings.theme}
									onchange={(v) => sidaSettings.update((s) => ({ ...s, theme: v as 'light' | 'dark' }))}
									label="Theme"
								/>
							</li>
							<li class="flex items-center justify-between gap-4 px-4 py-3">
								<div class="min-w-0">
									<p class="text-sm font-medium text-ink">Font size</p>
									<p class="mt-0.5 text-xs text-ink-tertiary">Increase text size across the shell.</p>
								</div>
								<SegmentedControl
									options={[
										{ id: 'default', label: 'Default' },
										{ id: 'large', label: 'Large' },
										{ id: 'larger', label: 'Larger' }
									]}
									value={$sidaSettings.fontSize}
									onchange={(v) => sidaSettings.update((s) => ({ ...s, fontSize: v as 'default' | 'large' | 'larger' }))}
									label="Font size"
								/>
							</li>
						</ul>
					</section>
				{/if}
			</div>
		{/key}
	</div>
</div>

{#if photoEditorOpen && pendingPhoto}
	<ImageEditor
		bind:open={photoEditorOpen}
		source={pendingPhoto.url}
		preset={pendingPhoto.target}
		fileType={pendingPhoto.type}
		title={pendingPhoto.target === 'avatar' ? 'Adjust profile picture' : 'Adjust banner'}
		onconfirm={onPhotoEdited}
		oncancel={onPhotoEditCancel}
	/>
{/if}

{#if confirmSignOut}
	<Dialog bind:open={confirmSignOut} title="Sign out of YOUreka?">
		<p class="text-sm text-ink-secondary">
			You’ll be signed out of this product and returned to the public landing. Your local prototype
			session will be cleared.
		</p>
		{#snippet actions()}
			<Button variant="ghost" onclick={() => (confirmSignOut = false)}>Stay signed in</Button>
			<Button variant="danger" onclick={continueToSignOut}>Sign out</Button>
		{/snippet}
	</Dialog>
{/if}

<style>
	/* Sign-out reads red idle + hover. The class is applied inside the child
	 * Button, so :global() is required for the selector to reach it; the
	 * scoped-descendant specificity beats the ghost Button's own utilities
	 * (no !important, no layer fight). */
	.signout-row :global(.signout-btn) {
		color: var(--sida-status-danger);
	}
	.signout-row :global(.signout-btn):hover {
		color: var(--sida-status-danger);
		background-color: var(--sida-status-danger-subtle);
	}
</style>
