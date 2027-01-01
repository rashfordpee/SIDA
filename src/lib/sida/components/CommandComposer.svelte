<script lang="ts">
	import { fade } from 'svelte/transition';
	import { ArrowUp, Plus, Upload } from '@lucide/svelte';
	import Menu from './Menu.svelte';
	import Progress from './Progress.svelte';
	import { toasts } from '$lib/sida/foundation/toasts';

	/** file payload emitted once fully read (kind captured from File.type/name) */
	export interface PickedFile {
		name: string;
		url: string;
		kind: 'image' | 'doc';
		mime?: string;
		size?: number;
	}

	interface Props {
		/** Greyed-out hint text */
		placeholder?: string;
		/** The text (two-way) */
		value?: string;
		/** Disables the box */
		disabled?: boolean;
		/** Shows a sending state */
		submitting?: boolean;
		/** Maximum textarea height before it scrolls, in pixels */
		maxHeight?: number;
		/** Accessible label for the attachment button */
		attachmentLabel?: string;
		/** Runs with the text on send */
		onsubmit?: (value: string) => void;
		/** fired with fully-read files (real read progress shown inline meanwhile) */
		onFiles?: (files: PickedFile[]) => void;
		/** Extra classes on the root element. */
		class?: string;
	}

	let {
		placeholder = 'Type your command',
		value = $bindable(),
		disabled = false,
		submitting = false,
		maxHeight = 128,
		attachmentLabel = 'Add attachment',
		onsubmit,
		onFiles,
		class: klass = ''
	}: Props = $props();

	let inputEl: HTMLTextAreaElement;

	let fileRef = $state<HTMLInputElement>();
	/** in-flight reads with actual byte progress (FileReader events) */
	let uploads = $state<{ uid: number; name: string; loaded: number; total: number; startedAt: number }[]>([]);
	let uploadSeq = 0;
	/** minimum time (ms) a progress row stays visible so rapid reads still register */
	const MIN_DWELL = 600;

	// Dynamic height while typing multiple lines; settles back to one line
	// on submit or when programmatically cleared.
	function autosize() {
		if (!inputEl) return;
		inputEl.style.height = 'auto';
		inputEl.style.height = Math.min(inputEl.scrollHeight, maxHeight) + 'px';
	}

	$effect(() => {
		autosize();
	});

	function handleSubmit() {
		const trimmed = (value ?? '').trim();
		if (!trimmed || submitting) return;
		onsubmit?.(trimmed);
		value = '';
		inputEl?.focus();
	}

	function uploadFile() {
		fileRef?.click();
	}

	function kindFor(file: File): 'image' | 'doc' {
		if (file.type.startsWith('image/')) return 'image';
		return /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(file.name) ? 'image' : 'doc';
	}

	function onFileChange() {
		const picked = fileRef?.files ? Array.from(fileRef.files) : [];
		// Clear the input so the same file can be re-picked later.
		if (fileRef) fileRef.value = '';
		if (picked.length === 0) return;
		const done: PickedFile[] = [];
		let settled = 0;
		for (const file of picked) {
			const entry = { uid: ++uploadSeq, name: file.name, loaded: 0, total: file.size || 1, startedAt: Date.now() };
			uploads.push(entry);
			// Chunked read: FileReader.onprogress fires ~never for local files,
			// so advance through genuinely-read bytes slice by slice instead.
			// Every intermediate value is real — only the final dwell is floored.
			const CHUNK = 256 * 1024;
			const parts: BlobPart[] = [];
			let offset = 0;
			const readNext = () => {
				if (offset >= file.size) {
					const blob = new Blob(parts, { type: file.type || 'application/octet-stream' });
					done.push({
						name: file.name,
						url: URL.createObjectURL(blob),
						kind: kindFor(file),
						mime: file.type || undefined,
						size: file.size
					});
					entry.loaded = entry.total;
					finish(entry);
					return;
				}
				const reader = new FileReader();
				reader.onload = () => {
					if (reader.result instanceof ArrayBuffer) {
						parts.push(reader.result);
						offset += reader.result.byteLength;
						entry.loaded = Math.min(offset, entry.total);
					}
					readNext();
				};
				reader.onerror = () => finish(entry);
				reader.readAsArrayBuffer(file.slice(offset, offset + CHUNK));
			};
			if (file.size === 0) {
				done.push({
					name: file.name,
					url: URL.createObjectURL(file),
					kind: kindFor(file),
					mime: file.type || undefined,
					size: file.size
				});
				entry.loaded = entry.total;
				finish(entry);
			} else {
				readNext();
			}
		}
		function finish(entry: { uid: number; name: string; startedAt: number }) {
			// Values stay real — only the dwell is floored so rapid reads show
			// their sweep ending in Complete before fading out.
			const wait = Math.max(0, MIN_DWELL - (Date.now() - entry.startedAt));
			setTimeout(() => {
				uploads = uploads.filter((u) => u.uid !== entry.uid);
			}, wait);
			settled += 1;
			if (settled === picked.length && done.length > 0) {
				onFiles?.(done);
				toasts.push({
					tone: 'success',
					title: done.length === 1 ? '1 file added to chat' : `${done.length} files added to chat`
				});
			}
		}
	}
</script>

<form class="w-full {klass}" onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
	{#if uploads.length > 0}
		<div class="flex flex-col gap-2 px-2 pb-2" role="status" aria-label="Reading files">
			{#each uploads as upload (upload.uid)}
				<div transition:fade={{ duration: 150 }}>
					<Progress
						label="Reading {upload.name}…"
						value={upload.loaded}
						max={upload.total}
						showValue={false}
					/>
				</div>
			{/each}
		</div>
	{/if}
	<!-- One composed interactive control. Focus is signalled by the outer
	     shell stroke switching to the active product accent (focus-within);
	     the inner textarea carries no outline of its own. The `+` control
	     is the library Menu (icon trigger, opens upward) with the
	     attachment/input-sources menu — never a generic actions menu. -->
	<div class="flex items-end gap-2 rounded-[var(--sida-radius-sm)] border border-line-default bg-panel p-2 transition-colors focus-within:border-accent">
		<div class="relative min-w-0 shrink-0">
			{#if disabled}
				<span
					aria-hidden="true"
					class="flex size-11 items-center justify-center rounded-full text-ink-secondary opacity-40"
				>
					<Plus size={20} />
				</span>
			{:else}
				<Menu
					triggerVariant="icon"
					triggerIcon={Plus}
					triggerLabel={attachmentLabel}
					direction="up"
					align="left"
					menuLabel="Attachment options"
					items={[{ id: 'upload', label: 'Upload file', icon: Upload }]}
					onSelect={(id) => {
						if (id === 'upload') uploadFile();
					}}
				/>
			{/if}

			<input bind:this={fileRef} type="file" class="sr-only" onchange={onFileChange} tabindex="-1" />
		</div>

		<textarea
			bind:this={inputEl}
			bind:value
			rows={1}
			disabled={disabled}
			placeholder={placeholder}
			aria-label="Command"
			style="outline: none; max-height: {maxHeight}px"
			oninput={autosize}
			onkeydown={(e) => {
				if (e.key === 'Enter' && !e.shiftKey) {
					e.preventDefault();
					handleSubmit();
				}
			}}
			class="min-h-9 min-w-0 flex-1 resize-none bg-transparent py-2 text-[16px] text-ink placeholder:text-ink-tertiary outline-none focus:outline-none"
		></textarea>
		<button
			type="submit"
			aria-label="Send command"
			disabled={disabled || submitting || !(value ?? '').trim()}
			class="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-sm transition outline-none hover:bg-accent-hover active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--sida-focus-ring) disabled:pointer-events-none disabled:opacity-40"
		>
			<ArrowUp size={18} />
		</button>
	</div>
</form>
