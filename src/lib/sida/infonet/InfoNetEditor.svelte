<script lang="ts">
	import {
		Bold,
		ChevronRight,
		Code,
		Heading2,
		Image as ImageIcon,
		Italic,
		Link2,
		List,
		ListOrdered,
		MousePointerClick,
		Quote,
		Strikethrough,
		StickyNote,
		Trash2
	} from '@lucide/svelte';
	import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
	import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
	import TextArea from '$lib/sida/components/TextArea.svelte';
	import Select from '$lib/sida/components/Select.svelte';
	import Button from '$lib/sida/components/Button.svelte';
	import IconButton from '$lib/sida/components/IconButton.svelte';
	import Toggle from '$lib/sida/components/Toggle.svelte';
	import Menu from '$lib/sida/components/Menu.svelte';
	import Tooltip from '$lib/sida/components/Tooltip.svelte';
	import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
	import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
	import ImageEditor from '$lib/sida/components/ImageEditor.svelte';
	import InfoNetBody from '$lib/sida/infonet/InfoNetBody.svelte';
	import {
		INFO_NET_EDITOR_KINDS,
		addEntry,
		newEntryId,
		removeEntry,
		updateEntry,
		type InfoNetEditorKind,
		type InfoNetEntry
	} from '$lib/sida/infonet/infonetStore';
	import { relativeTime } from '$lib/sida/foundation/format';
	import { toasts } from '$lib/sida/foundation/toasts';
	import type { ProductId } from '$lib/sida/config/types';

	interface Props {
		productId: ProductId;
		entry?: InfoNetEntry | null;
		/** fired after save with the saved entry id (host navigates) */
		onSave: (id: string) => void;
		/** fired after delete + disintegration completes (host navigates) */
		onDelete: () => void;
		/** fired for Back/Cancel (host navigates) */
		onCancel: () => void;
		/** fired for the toast "View" action (host shows the customer feed) */
		onViewInInfoNet: () => void;
	}

	let { productId, entry = null, onSave, onDelete, onCancel, onViewInInfoNet }: Props = $props();

	let kind = $state<InfoNetEditorKind>('notice');
	let headline = $state('');
	let summary = $state('');
	let body = $state('');
	let error = $state('');
	/** optional deadline: revealed by toggle, stored as YYYY-MM-DD */
	let hasDeadline = $state(false);
	let deadline = $state('');
	let deadlineError = $state('');
	let bodyEl = $state<HTMLTextAreaElement>();
	let confirmDelete = $state(false);
	let disintegrating = $state(false);
	let showHelp = $state(false);
	/** device image awaiting crop in the editor (source URL revoked on confirm/cancel) */
	let pendingImage = $state<{ url: string; type: string } | null>(null);
	let editorOpen = $state(false);
	let imageInput = $state<HTMLInputElement>();

	const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

	function onImagePick(e: Event) {
		const input = e.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		if (!file.type.startsWith('image/')) {
			toasts.push({ tone: 'warning', title: 'Not an image', description: 'Choose an image file.' });
			return;
		}
		if (file.size > MAX_IMAGE_BYTES) {
			toasts.push({
				tone: 'warning',
				title: 'Image too large',
				description: 'Choose an image under 5 MB.'
			});
			return;
		}
		pendingImage = { url: URL.createObjectURL(file), type: file.type };
		editorOpen = true;
	}

	function onImageEdited(result: { blob: Blob; url: string }) {
		if (pendingImage) URL.revokeObjectURL(pendingImage.url);
		pendingImage = null;
		insertAtCaret(`<Image src="${result.url}" alt="Describe the image" />`);
	}

	function onImageEditCancel() {
		if (pendingImage) URL.revokeObjectURL(pendingImage.url);
		pendingImage = null;
	}

	// Seed the editable fields from the item once it is available. `$effect.pre`
	// (rather than a $state initializer) avoids the `state_referenced_locally`
	// warning and keeps the form editable state independent of the prop.
	$effect.pre(() => {
		if (!entry) return;
		kind = entry.kind;
		headline = entry.headline;
		summary = entry.summary;
		body = entry.body ?? '';
		hasDeadline = !!entry.deadlineAt;
		deadline = entry.deadlineAt ?? '';
	});

	/** publish is gated on content: Type prefills to Notice and always holds a
	 *  valid value, so only headline + summary + body are required */
	const canPublish = $derived(
		headline.trim().length > 0 && summary.trim().length > 0 && body.trim().length > 0
	);

	const kindOptions = INFO_NET_EDITOR_KINDS.map((k) => ({ value: k.id, label: k.label }));

	/** local today as YYYY-MM-DD (lexicographically comparable with the date input) */
	function todayStr(): string {
		const d = new Date();
		const m = String(d.getMonth() + 1).padStart(2, '0');
		const day = String(d.getDate()).padStart(2, '0');
		return `${d.getFullYear()}-${m}-${day}`;
	}

	const INSERTS = {
		action: '<ActionButton label="Pay now" action="make-payment" />',
		callout: '<Callout tone="information">Add your note here.</Callout>'
	};

	/**
	 * Apply an edit to the real textarea. `execCommand('insertText')` keeps the
	 * browser's native undo stack intact; if unavailable we fall back to
	 * setRangeText. The native `input` event syncs `body` via bind:value.
	 */
	function applyText(replacement: string) {
		const el = bodyEl;
		if (!el) {
			body = replacement;
			return;
		}
		el.focus();
		let ok = false;
		try {
			ok = document.execCommand('insertText', false, replacement);
		} catch {
			ok = false;
		}
		if (!ok) {
			const start = el.selectionStart ?? el.value.length;
			const end = el.selectionEnd ?? start;
			el.setRangeText(replacement, start, end, 'end');
			body = el.value;
		}
	}

	/** Additive insert — never deletes a selection; inserts at the caret/end. */
	function insertAtCaret(snippet: string) {
		const el = bodyEl;
		if (!el) {
			body = body ? `${body}\n\n${snippet}` : snippet;
			return;
		}
		const value = el.value;
		const start = el.selectionStart ?? value.length;
		const end = el.selectionEnd ?? start;
		const pos = Math.max(0, Math.min(end, value.length));
		const before = value.slice(0, pos);
		const after = value.slice(pos);
		const padBefore = before && !before.endsWith('\n') ? '\n\n' : '';
		const padAfter = after && !after.startsWith('\n') ? '\n\n' : '';
		el.focus();
		el.setSelectionRange(pos, pos); // collapse the selection — never delete it
		applyText(`${padBefore}${snippet}${padAfter}`);
	}

	/** Inline formatting: wrap the selection (toggle off if already wrapped). */
	function wrapSelection(prefix: string, suffix = prefix) {
		const el = bodyEl;
		if (!el) return;
		const value = el.value;
		const start = el.selectionStart ?? 0;
		const end = el.selectionEnd ?? start;
		const selected = value.slice(start, end);

		if (!selected) {
			el.focus();
			el.setSelectionRange(start, start);
			applyText(`${prefix}${suffix}`);
			requestAnimationFrame(() => {
				el.focus();
				el.setSelectionRange(start + prefix.length, start + prefix.length);
			});
			return;
		}

		const wrapped =
			start >= prefix.length &&
			value.slice(start - prefix.length, start) === prefix &&
			value.slice(end, end + suffix.length) === suffix;

		if (wrapped) {
			el.focus();
			el.setSelectionRange(start - prefix.length, end + suffix.length);
			applyText(selected);
			const caret = start - prefix.length;
			requestAnimationFrame(() => {
				el.focus();
				el.setSelectionRange(caret, caret + selected.length);
			});
		} else {
			el.focus();
			el.setSelectionRange(start, end);
			applyText(`${prefix}${selected}${suffix}`);
			requestAnimationFrame(() => {
				el.focus();
				el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
			});
		}
	}

	/** Line-level formatting: prefix each selected line (toggle off if all set). */
	function prefixLines(prefix: string) {
		const el = bodyEl;
		if (!el) return;
		const value = el.value;
		const selStart = el.selectionStart ?? 0;
		const selEnd = el.selectionEnd ?? selStart;
		const lineStart = value.lastIndexOf('\n', Math.max(0, selStart - 1)) + 1;
		let lineEnd = value.indexOf('\n', selEnd);
		if (lineEnd === -1) lineEnd = value.length;
		const lines = value.slice(lineStart, lineEnd).split('\n');
		const allPrefixed = lines.every((l) => l === '' || l.startsWith(prefix));
		const next = lines
			.map((l) => {
				if (l === '') return l;
				if (allPrefixed) return l.slice(prefix.length);
				return l.startsWith(prefix) ? l : prefix + l;
			})
			.join('\n');
		el.focus();
		el.setSelectionRange(lineStart, lineEnd);
		applyText(next);
		requestAnimationFrame(() => {
			el.focus();
			el.setSelectionRange(lineStart, lineStart + next.length);
		});
	}

	/** Markdown link: wraps the selection and selects the URL placeholder. */
	function insertLink() {
		const el = bodyEl;
		if (!el) return;
		const value = el.value;
		const start = el.selectionStart ?? 0;
		const end = el.selectionEnd ?? start;
		const selected = value.slice(start, end) || 'text';
		el.focus();
		el.setSelectionRange(start, end);
		applyText(`[${selected}](https://)`);
		const urlStart = start + 1 + selected.length + 2;
		requestAnimationFrame(() => {
			el.focus();
			el.setSelectionRange(urlStart, urlStart + 'https://'.length);
		});
	}

	// Keyboard shortcuts for the common inline formats.
	$effect(() => {
		const el = bodyEl;
		if (!el) return;
		const onKey = (e: KeyboardEvent) => {
			if (!(e.metaKey || e.ctrlKey)) return;
			const k = e.key.toLowerCase();
			if (k === 'b') {
				e.preventDefault();
				wrapSelection('**');
			} else if (k === 'i') {
				e.preventDefault();
				wrapSelection('*');
			} else if (k === 'k') {
				e.preventDefault();
				insertLink();
			}
		};
		el.addEventListener('keydown', onKey);
		return () => el.removeEventListener('keydown', onKey);
	});

	function save() {
		if (!headline.trim()) {
			error = 'Give the item a headline.';
			return;
		}
		error = '';
		deadlineError = '';
		// Deadlines are future-only: a notice can never be born void. Live
		// items still expire on their own (see customerEntries).
		let deadlineAt: string | undefined;
		if (hasDeadline) {
			if (!deadline) {
				deadlineError = 'Pick a deadline day.';
				return;
			}
			if (
				!/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
				Number.isNaN(new Date(deadline).getTime())
			) {
				deadlineError = 'Enter a valid date.';
				return;
			}
			if (deadline < todayStr()) {
				deadlineError = 'Deadline must be today or later — past notices are void.';
				return;
			}
			deadlineAt = deadline;
		}
		const patch = {
			kind,
			headline: headline.trim(),
			summary: summary.trim(),
			body,
			deadlineAt
		};
		if (entry) {
			updateEntry(productId, entry.id, patch);
			toasts.push({
				tone: 'success',
				title: 'Item updated',
				actionLabel: 'View',
				onAction: onViewInInfoNet
			});
			onSave(entry.id);
		} else {
			const id = newEntryId();
			addEntry(productId, { id, timestamp: 'Just now', ...patch });
			toasts.push({
				tone: 'success',
				title: 'Post published',
				actionLabel: 'View',
				onAction: onViewInInfoNet
			});
			onSave(id);
		}
	}

	function requestDelete() {
		confirmDelete = true;
	}

	function confirmedDelete() {
		confirmDelete = false;
		disintegrating = true;
	}

	function onDisintegrated() {
		if (!entry) return;
		removeEntry(productId, entry.id);
		toasts.push({ tone: 'information', title: 'Item deleted' });
		onDelete();
	}
</script>

<div
	class="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain px-gutter py-6 [scrollbar-gutter:stable] md:px-8"
>
	<div class="mx-auto w-full max-w-5xl">
		<DisintegrationEffect trigger={disintegrating} onComplete={onDisintegrated}>
			<BackNavigation parent="InfoNET items" onclick={onCancel} />

			<div class="flex flex-wrap items-center justify-between gap-2">
				<h1 class="text-lg font-bold text-ink">{entry ? 'Edit InfoNET item' : 'New InfoNET item'}</h1>
				<div class="flex shrink-0 items-center gap-2">
					{#if entry?.publishedAt}
						<p class="text-xs text-ink-tertiary">Published · {relativeTime(entry.publishedAt)}</p>
					{:else}
						<p class="text-xs text-ink-tertiary">{entry ? 'Published · earlier' : 'Unsaved'}</p>
					{/if}
					{#if entry}
						<Menu
							menuLabel="Item actions"
							items={[{ id: 'delete', label: 'Delete', icon: Trash2, danger: true }]}
							onSelect={() => requestDelete()}
						/>
					{/if}
				</div>
			</div>

	<div class="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
		<!-- Editor -->
		<div class="flex flex-col gap-5">
			<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<Select
					label="Type"
					options={kindOptions}
					value={kind}
					required
					onchange={(v: string) => {
						kind = v as InfoNetEditorKind;
					}}
				/>
				<FloatingInput
					label="Headline"
					bind:value={headline}
					error={error}
					required
					maxlength={60}
					showCount
					helper="One line on the card — keep it short."
				/>
			</div>
			<div>
				<Toggle
					label="This item has a deadline"
					helper="Shows a due cue and hides the item after the day passes."
					bind:checked={hasDeadline}
				/>
				{#if hasDeadline}
					<div class="mt-3 max-w-xs">
						<FloatingInput
							label="Deadline day"
							type="date"
							bind:value={deadline}
							min={todayStr()}
							error={deadlineError}
							required
							helper="Readers see Due in Xd; the item hides itself after this day."
						/>
					</div>
				{/if}
			</div>
			<TextArea
				label="Summary"
				bind:value={summary}
				rows={2}
				required
				maxlength={140}
				showCount
				placeholder="One-line preview for the card"
				helper="One-line preview under the headline."
			/>

			<div>
				<!-- Format + component toolbar. preventDefault on mousedown keeps the
				     textarea focused so formatting targets the right selection. -->
				<div
					role="toolbar"
					aria-label="Formatting and insert tools"
					tabindex="-1"
					class="mb-4 flex flex-wrap items-center gap-1"
					onmousedown={(e) => e.preventDefault()}
				>
					<Tooltip content="Bold (Ctrl/Cmd+B)">
						<IconButton label="Bold" variant="subtle" onclick={() => wrapSelection('**')}>
							<Bold size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Italic (Ctrl/Cmd+I)">
						<IconButton label="Italic" variant="subtle" onclick={() => wrapSelection('*')}>
							<Italic size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Strikethrough">
						<IconButton label="Strikethrough" variant="subtle" onclick={() => wrapSelection('~~')}>
							<Strikethrough size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Inline code">
						<IconButton label="Inline code" variant="subtle" onclick={() => wrapSelection('`')}>
							<Code size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Link (Ctrl/Cmd+K)">
						<IconButton label="Link" variant="subtle" onclick={insertLink}>
							<Link2 size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Upload image">
						<IconButton label="Upload image" variant="subtle" onclick={() => imageInput?.click()}>
							<ImageIcon size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<input
						bind:this={imageInput}
						type="file"
						accept="image/*"
						class="hidden"
						onchange={onImagePick}
					/>
					<span class="mx-1 h-6 w-px shrink-0 bg-line-subtle" aria-hidden="true"></span>
					<Tooltip content="Heading">
						<IconButton label="Heading" variant="subtle" onclick={() => prefixLines('## ')}>
							<Heading2 size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Bullet list">
						<IconButton label="Bullet list" variant="subtle" onclick={() => prefixLines('- ')}>
							<List size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Numbered list">
						<IconButton label="Numbered list" variant="subtle" onclick={() => prefixLines('1. ')}>
							<ListOrdered size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<Tooltip content="Quote">
						<IconButton label="Quote" variant="subtle" onclick={() => prefixLines('> ')}>
							<Quote size={17} aria-hidden="true" />
						</IconButton>
					</Tooltip>
					<span class="mx-1 h-6 w-px shrink-0 bg-line-subtle" aria-hidden="true"></span>
					<Button variant="secondary" size="small" onclick={() => insertAtCaret(INSERTS.action)}>
						{#snippet startIcon()}<MousePointerClick size={14} aria-hidden="true" />{/snippet}
						Action button
					</Button>
					<Button variant="secondary" size="small" onclick={() => insertAtCaret(INSERTS.callout)}>
						{#snippet startIcon()}<StickyNote size={14} aria-hidden="true" />{/snippet}
						Callout
					</Button>
				</div>

				<TextArea
					label="Body"
					bind:value={body}
					bind:element={bodyEl}
					rows={12}
					required
					maxlength={2000}
					showCount
					placeholder="Write the notice. Use the toolbar to format or insert components."
					helper="Markdown supported. Aim under 2,000 characters."
				/>

				<details
					bind:open={showHelp}
					class="mt-3 rounded-[var(--sida-radius-sm)] border border-line-subtle bg-panel px-3 py-2"
				>
					<summary
						class="flex cursor-pointer list-none items-center gap-1.5 text-xs font-medium text-ink-secondary [&::-webkit-details-marker]:hidden"
					>
						<ChevronRight
							size={14}
							aria-hidden="true"
							class="shrink-0 transition-transform duration-fast {showHelp ? 'rotate-90' : ''}"
						/>
						What can I insert?
					</summary>
					<div class="mt-2 flex flex-col gap-1.5 text-xs leading-relaxed text-ink-tertiary">
						<p>Markdown is supported (headings, bold, lists, links, quotes).</p>
						<p>
							<span class="font-mono">&lt;ActionButton label="Pay now" action="make-payment" /&gt;</span>
							— a button that runs a real action.
						</p>
						<p>
							<span class="font-mono">&lt;Callout tone="information|warning|danger|success"&gt;…&lt;/Callout&gt;</span>
						</p>
						<p><span class="font-mono">&lt;Link href="https://…"&gt;…&lt;/Link&gt;</span></p>
						<p>
							<span class="font-mono">&lt;Image src="…" alt="…" /&gt;</span>
							— upload via the toolbar image button; a description is required.
						</p>
						<p>Other HTML is shown as plain text.</p>
					</div>
				</details>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<Button variant="primary" onclick={save} disabled={!canPublish}>
					{entry ? 'Save changes' : 'Publish post'}
				</Button>
				<Button variant="secondary" onclick={onCancel}>Cancel</Button>
			</div>
			{#if !canPublish}
				<p class="text-xs text-ink-tertiary">Fill in headline, summary and body to publish.</p>
			{/if}
		</div>

		<!-- Live preview -->
		<div class="lg:sticky lg:top-4 lg:self-start">
			<p class="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-tertiary">Preview</p>
			<div class="rounded-[var(--sida-radius-sm)] border border-line-subtle bg-canvas p-4">
				{#if headline || body || summary}
					<div class="flex items-center gap-2 text-xs text-ink-tertiary">
						<span class="font-medium text-ink-secondary">{kind}</span>
						<span aria-hidden="true">·</span>
						<span>Just now</span>
					</div>
					{#if headline}<h3 class="mt-2 text-sm font-semibold text-ink">{headline}</h3>{/if}
					{#if summary}<p class="mt-1 text-sm text-ink-secondary">{summary}</p>{/if}
					{#if body}
						<div class="mt-3">
							<InfoNetBody
								{body}
								onaction={(command) =>
									toasts.push({ tone: 'information', title: 'Preview action', description: command })}
							/>
						</div>
					{/if}
				{:else}
					<p class="text-sm text-ink-tertiary">Start typing to preview the item.</p>
				{/if}
			</div>
		</div>
	</div>

		</DisintegrationEffect>
	</div>
</div>

<ConfirmDialog
	bind:open={confirmDelete}
	title="Delete this item?"
	description="This removes the item from the Content Editor and the product InfoNET."
	dangerNote="This cannot be undone."
	confirmWord="DELETE"
	confirmLabel="Delete permanently"
	onConfirm={confirmedDelete}
	onCancel={() => (confirmDelete = false)}
/>

{#if editorOpen && pendingImage}
	<ImageEditor
		bind:open={editorOpen}
		source={pendingImage.url}
		preset="free"
		fileType={pendingImage.type}
		title="Adjust image"
		onconfirm={onImageEdited}
		oncancel={onImageEditCancel}
	/>
{/if}
