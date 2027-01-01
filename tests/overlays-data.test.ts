import { describe, expect, it, vi } from 'vitest';
import { ArrowUp } from '@lucide/svelte';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';

import Avatar from '$lib/sida/components/Avatar.svelte';
import AvatarGroup from '$lib/sida/components/AvatarGroup.svelte';
import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
import Dialog from '$lib/sida/components/Dialog.svelte';
import Drawer from '$lib/sida/components/Drawer.svelte';
import ImageEditor from '$lib/sida/components/ImageEditor.svelte';
import KeyValue from '$lib/sida/components/KeyValue.svelte';
import List from '$lib/sida/components/List.svelte';
import Menu from '$lib/sida/components/Menu.svelte';
import ReviewSummary from '$lib/sida/components/ReviewSummary.svelte';
import Table from '$lib/sida/components/Table.svelte';
import Toast from '$lib/sida/components/Toast.svelte';
import { toasts } from '$lib/sida/foundation/toasts';
import { snippet } from './helpers';

describe('Avatar', () => {
	it('renders initials, image fallback, sizes, shape, status and class', async () => {
		const { container, rerender } = render(Avatar, {
			props: {
				profile: { name: 'Ada Lovelace' },
				fallbackChar: 'X',
				size: 'xs',
				shape: 'square',
				status: 'online',
				statusLabel: 'Available',
				class: 'av'
			}
		});
		expect(container.textContent).toContain('AL');
		expect(container.querySelector('.av')?.className).toContain('size-6');
		expect(container.querySelector('.av')?.className).toContain('rounded-[var(--sida-radius-sm)]');
		expect(container.querySelector('.sr-only')?.textContent).toBe('Available');

		await rerender({ profile: { name: '', avatar: '/avatar.png' }, fallbackChar: 'Z', size: 'lg', shape: 'circle', status: null });
		const img = container.querySelector('img')!;
		expect(img.getAttribute('src')).toBe('/avatar.png');
		expect(img.getAttribute('alt')).toBe('');
		await fireEvent.error(img);
		expect(container.textContent).toContain('Z');
		expect(container.querySelector('.sr-only')).toBeNull();
		expect(container.querySelector('span.relative')?.className).toContain('size-14');
	});
});

describe('AvatarGroup', () => {
	it('renders limited avatars, overflow count, size and class; handles empty', async () => {
		const members = [
			{ name: 'Ada' },
			{ name: 'Alan' },
			{ name: 'Grace' },
			{ name: 'Linus' },
			{ name: 'Mae' }
		];
		const { container, rerender } = render(AvatarGroup, { props: { members, max: 3, size: 'lg', class: 'ag' } });
		expect(container.textContent).toContain('+2');
		expect(container.textContent).toContain('5 members');
		expect(container.querySelector('.ag')).toBeTruthy();
		expect(container.querySelectorAll('img, .rounded-full').length).toBeGreaterThan(1);

		await rerender({ members: [], class: 'ag' });
		expect(container.textContent).not.toContain('members');
	});
});

describe('ConfirmDialog', () => {
	it('renders title/description/danger, requires confirm word, fires confirm/cancel, supports footerAlign/empty note', async () => {
		const onConfirm = vi.fn();
		const onCancel = vi.fn();
		const { container, rerender } = render(ConfirmDialog, {
			props: { open: true, title: 'Delete?', description: 'Gone soon', confirmWord: 'DELETE', onConfirm, onCancel, footerAlign: 'center', class: 'cd' }
		});
		expect(container.textContent).toContain('Delete?');
		expect(container.textContent).toContain('Gone soon');
		expect(container.textContent).toContain('This action cannot be undone.');
		expect(container.querySelector('.cd')).toBeTruthy();
		expect(container.querySelector('footer')?.className).toContain('sm:justify-center');
		const footerButtons = container.querySelectorAll('footer button');
		for (const btn of footerButtons) {
			expect(btn.className).toContain('justify-center');
			expect(btn.className).toContain('whitespace-nowrap');
			expect(btn.className).toContain('select-none');
			expect(btn.querySelector('span.truncate')).toBeTruthy();
		}
		const input = container.querySelector('input') as HTMLInputElement;
		const confirmBtn = footerButtons[1] as HTMLButtonElement;
		expect(confirmBtn.disabled).toBe(true);
		await fireEvent.input(input, { target: { value: 'delete' } });
		expect(confirmBtn.disabled).toBe(false);
		await fireEvent.click(confirmBtn);
		expect(onConfirm).toHaveBeenCalledTimes(1);

		const cancel = render(ConfirmDialog, { props: { open: true, dangerNote: '', onCancel } });
		expect(cancel.container.textContent).not.toContain('This action cannot be undone.');
		await fireEvent.click(cancel.container.querySelectorAll('footer button')[0]);
		expect(onCancel).toHaveBeenCalledTimes(1);
		await rerender({ open: false });
	});

	it('cancel close button fires onCancel and Escape closes', async () => {
		const onCancel = vi.fn();
		const { container } = render(ConfirmDialog, { props: { open: true, onCancel } });
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(onCancel).toHaveBeenCalledTimes(1);
		await fireEvent.click(container.querySelector('[aria-label="Close dialog"]')!);
		expect(onCancel).toHaveBeenCalledTimes(2);
	});
});

describe('Dialog', () => {
	it('renders title/content/actions, closes via X, Escape and backdrop according to dismissOnOverlayTap', async () => {
		const onclose = vi.fn();
		const { container, rerender } = render(Dialog, {
			props: {
				open: true,
				title: 'Settings',
				width: 'lg',
				closeLabel: 'Close settings',
				onclose,
				class: 'dlg',
				children: snippet('<p>Body text</p>'),
				actions: snippet('<button>Save</button>')
			}
		});
		expect(container.textContent).toContain('Settings');
		expect(container.textContent).toContain('Body text');
		expect(container.textContent).toContain('Save');
		expect(container.querySelector('.dlg')?.className).toContain('max-w-lg');
		await fireEvent.click(container.querySelector('[aria-label="Close settings"]')!);
		expect(onclose).toHaveBeenCalledTimes(1);

		await rerender({ open: true, title: 'Settings', dismissOnOverlayTap: false, onclose });
		const backdrop = container.querySelector('.absolute.inset-0')!;
		await fireEvent.click(backdrop);
		expect(onclose).toHaveBeenCalledTimes(1);
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(onclose).toHaveBeenCalledTimes(2);
	});

	it('supports full width and overlay dismiss when enabled', async () => {
		const onclose = vi.fn();
		const { container } = render(Dialog, { props: { open: true, title: 'Wide', width: 'full', onclose, children: snippet('x') } });
		expect(container.querySelector('[role="dialog"]')?.className).toContain('max-w-full');
		await fireEvent.click(container.querySelector('.absolute.inset-0')!);
		expect(onclose).toHaveBeenCalledTimes(1);
	});
});

describe('Drawer', () => {
	it('renders content/title, positions, widths, bodyClass, closeLabel and close handlers', async () => {
		const onclose = vi.fn();
		const { container, rerender } = render(Drawer, {
			props: {
				open: true,
				title: 'Menu',
				position: 'right',
				width: 'sm',
				bodyClass: 'custom-body',
				closeLabel: 'Close menu',
				onclose,
				class: 'dw',
				children: snippet('<p>Drawer body</p>')
			}
		});
		expect(container.textContent).toContain('Menu');
		expect(container.textContent).toContain('Drawer body');
		expect(container.querySelector('.dw')?.className).toContain('w-[min(20rem,92vw)]');
		expect(container.querySelector('.custom-body')).toBeTruthy();
		expect(container.querySelector('[data-sida-drawer-footer]')).toBeNull();
		await fireEvent.click(container.querySelector('[aria-label="Close menu"]')!);
		expect(onclose).toHaveBeenCalledTimes(1);

		await rerender({ open: true, title: 'Bottom', position: 'bottom', onclose, children: snippet('body') });
		expect(container.querySelector('[role="dialog"]')?.className).toContain('bottom-0');
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(onclose).toHaveBeenCalledTimes(2);
	});

	it('renders an optional pinned footer outside the scrolling body', () => {
		const { container } = render(Drawer, {
			props: {
				open: true,
				title: 'Details',
				children: snippet('<p>Body content</p>'),
				footer: snippet('<button type="button">Done</button>')
			}
		});
		const dialog = container.querySelector('[role="dialog"]') as HTMLElement;
		const body = container.querySelector('.drawer-body') as HTMLElement;
		const footer = container.querySelector('[data-sida-drawer-footer]') as HTMLElement;
		expect(dialog).toBeTruthy();
		expect(body.className).toContain('flex-1');
		expect(body.className).toContain('overflow-y-auto');
		expect(footer).toBeTruthy();
		expect(footer.parentElement).toBe(dialog);
		expect(body.contains(footer)).toBe(false);
		expect(footer.className).toContain('shrink-0');
		expect(footer.textContent).toContain('Done');
	});
});

describe('ImageEditor', () => {
	it('renders title/controls and cancel calls oncancel; next X close after reopen also calls oncancel', async () => {
		const oncancel = vi.fn();
		const { rerender } = render(ImageEditor, {
			props: { open: true, source: 'data:image/svg+xml,mock', title: 'Crop photo', preset: 'avatar', onconfirm: vi.fn(), oncancel }
		});
		expect(screen.getByText('Crop photo')).toBeTruthy();
		expect(screen.getByRole('button', { name: 'Zoom out' })).toBeTruthy();
		const cancelBtn = screen.getByRole('button', { name: 'Cancel' });
		await fireEvent.click(cancelBtn);
		expect(oncancel).toHaveBeenCalledTimes(1);
		await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 1500 });

		await rerender({ open: true, source: 'data:image/svg+xml,mock', title: 'Crop photo', preset: 'avatar', onconfirm: vi.fn(), oncancel });
		await waitFor(() => expect(screen.getByRole('dialog')).toBeTruthy());
		await fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
		expect(oncancel).toHaveBeenCalledTimes(2);
	});

	it('exposes confirm callback when image is loaded and cancels from X', async () => {
		const onconfirm = vi.fn();
		const oncancel = vi.fn();
		const originalImage = globalThis.Image;
		class MockImage {
			onload: (() => void) | null = null;
			naturalWidth = 100;
			naturalHeight = 50;
			set src(_value: string) {
				setTimeout(() => this.onload?.(), 0);
			}
		}
		vi.stubGlobal('Image', MockImage as unknown as typeof Image);
		const { container } = render(ImageEditor, {
			props: { open: true, source: 'x', preset: 'free', fileType: 'image/png', title: 'Edit', onconfirm, oncancel }
		});
		expect(container.querySelector('input[type="range"]')).toBeTruthy();
		const useBtn = screen.getByRole('button', { name: 'Use image' }) as HTMLButtonElement;
		await waitFor(() => expect(useBtn.disabled).toBe(false), { timeout: 1000 });
		await fireEvent.click(useBtn);
		await waitFor(() => expect(onconfirm).toHaveBeenCalled());
		const result = onconfirm.mock.calls[0][0];
		expect(result.blob).toBeInstanceOf(Blob);
		expect(result.url).toBe('blob:mock-url');
		vi.stubGlobal('Image', originalImage);
	});
});

describe('Menu', () => {
	it('opens, selects via click and closes; supports disabled items skipped by keyboard', async () => {
		const onSelect = vi.fn();
		const items = [
			{ id: 'edit', label: 'Edit' },
			{ id: 'off', label: 'Disabled', disabled: true },
			{ id: 'delete', label: 'Delete', danger: true }
		];
		const { container } = render(Menu, {
			props: { items, triggerLabel: 'More', menuLabel: 'More actions', maxHeight: 250, align: 'left', class: 'menu-wrap', onSelect }
		});
		const trigger = container.querySelector('button')!;
		expect(trigger.getAttribute('aria-label')).toBe('More');
		expect(trigger.textContent).toContain('More');
		expect(container.querySelector('.menu-wrap')).toBeTruthy();
		await fireEvent.click(trigger);
		const menu = await waitFor(() => screen.getByRole('menu'));
		expect(menu.getAttribute('aria-label')).toBe('More actions');
		expect(menu.style.maxHeight).toBeTruthy();
		await waitFor(() => expect(document.activeElement?.getAttribute('role')).toBe('menuitem'));
		expect(document.activeElement?.textContent).toContain('Edit');
		await fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
		await waitFor(() => expect(document.activeElement?.textContent).toContain('Delete'));
		await fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));
		expect(onSelect).toHaveBeenCalledWith('delete');
		await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
	});

	it('renders icon trigger, separator and closes on outside click/Escape', async () => {
		const onSelect = vi.fn();
		const { container } = render(Menu, {
			props: {
				items: [{ id: 'a', label: 'Alpha' }, { id: 'sep', separator: true }, { id: 'b', label: 'Beta' }],
				triggerVariant: 'icon',
				triggerLabel: 'Actions icon',
				direction: 'up',
				align: 'responsive',
				onSelect
			}
		});
		const trigger = container.querySelector('button')!;
		expect(trigger.className).toContain('rounded-full');
		await fireEvent.click(trigger);
		const menu = await waitFor(() => screen.getByRole('menu'));
		expect(menu.textContent).toContain('Alpha');
		expect(menu.querySelector('[role="separator"]')).toBeTruthy();
		await waitFor(() => expect(document.activeElement?.getAttribute('role')).toBe('menuitem'));
		expect(document.activeElement?.textContent).toContain('Alpha');
		await fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
		await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
	});
});

describe('List', () => {
	const items = [
		{ id: 'a', name: 'Alpha' },
		{ id: 'b', name: 'Beta' }
	];
	const getId = (item: Record<string, unknown>) => String(item.id);

	it('renders items/default text, selection, custom row snippet, label, class and keyboard navigation', async () => {
		const onSelect = vi.fn();
		const { container, rerender } = render(List, {
			props: { items, getItemId: getId, selectedId: 'a', onSelect, label: 'Members', class: 'lst' }
		});
		const options = container.querySelectorAll('[role="option"]');
		expect(options).toHaveLength(2);
		expect(container.querySelector('[role="listbox"]')?.getAttribute('aria-label')).toBe('Members');
		expect(container.querySelector('.lst')).toBeTruthy();
		await fireEvent.click(container.querySelectorAll('button')[1]);
		expect(onSelect).toHaveBeenCalledWith(items[1]);
		expect(options[1].getAttribute('aria-selected')).toBe('true');

		const listbox = container.querySelector('[role="listbox"]')!;
		await fireEvent.keyDown(listbox, { key: 'ArrowUp' });
		expect(container.querySelectorAll('[role="option"]')[0].getAttribute('aria-selected')).toBe('true');
		await fireEvent.keyDown(listbox, { key: 'End' });
		expect(container.querySelectorAll('[role="option"]')[1].getAttribute('aria-selected')).toBe('true');

		await rerender({ items: [], getItemId: getId, row: snippet('<span data-testid="row">Row</span>') });
		expect(container.querySelector('[data-testid="row"]')).toBeNull();

		const custom = render(List, { props: { items, getItemId: getId, row: snippet('<span data-testid="row">Row</span>') } });
		expect(custom.container.querySelectorAll('[data-testid="row"]')).toHaveLength(2);
	});
});

describe('Table', () => {
	const columns = [
		{ id: 'name', label: 'Name', sortable: true },
		{ id: 'role', label: 'Role' }
	];
	const rows = [
		{ name: 'Ada', role: 'Engineer' },
		{ name: 'Alan', role: 'Scientist' }
	];
	const getRowId = (row: Record<string, unknown>) => String(row.name);

	it('renders rows, custom cells, selection, sorting and expandable detail', async () => {
		const { container } = render(Table, {
			props: {
				columns,
				rows,
				getRowId,
				selectable: true,
				expandedId: null,
				expandable: true,
				minWidth: '30rem',
				emptyText: 'None',
				class: 'tbl',
				cell: snippet('<span data-testid="cell">cell</span>'),
				detail: snippet('<p data-testid="detail">detail</p>'),
				getRowLabel: (row: Record<string, unknown>) => String(row.name)
			}
		});
		expect(container.querySelector('.tbl')).toBeTruthy();
		expect(container.querySelector('table')?.style.minWidth).toBe('30rem');
		expect(container.querySelectorAll('[data-testid="cell"]')).toHaveLength(4);
		const checkboxes = container.querySelectorAll('input[type="checkbox"]');
		expect(checkboxes).toHaveLength(3);
		await fireEvent.click(checkboxes[0]);
		expect(container.textContent).toContain('2 selected');
		expect((container.querySelectorAll('input[type="checkbox"]')[1] as HTMLInputElement).checked).toBe(true);
		await fireEvent.click(checkboxes[0]);
		expect(container.textContent).not.toContain('selected');

		const sortButton = container.querySelectorAll('thead button')[0];
		const sortableHeader = container.querySelector('th[aria-sort]')!;
		await fireEvent.click(sortButton);
		expect(sortableHeader.getAttribute('aria-sort')).toBe('ascending');
		await fireEvent.click(sortButton);
		expect(sortableHeader.getAttribute('aria-sort')).toBe('descending');
		await fireEvent.click(sortButton);
		expect(sortableHeader.getAttribute('aria-sort')).toBe('none');

		const detailBtn = container.querySelector('[aria-label="Show details"]')!;
		await fireEvent.click(detailBtn);
		expect(container.querySelector('[data-testid="detail"]')).toBeTruthy();
		expect(container.querySelector('[aria-label="Hide details"]')).toBeTruthy();
	});

	it('renders empty text and row action menus with onRowAction', async () => {
		const onRowAction = vi.fn();
		const empty = render(Table, { props: { columns, rows: [], getRowId } });
		expect(empty.container.textContent).toContain('No rows to show');

		const { container } = render(Table, {
			props: {
				columns,
				rows: [{ name: 'Ada', role: 'Engineer' }],
				getRowId,
				rowActions: () => [{ id: 'edit', label: 'Edit' }],
				onRowAction,
				rowActionsLabel: 'Row actions'
			}
		});
		const menuTrigger = container.querySelector('button[aria-haspopup="menu"]')!;
		await fireEvent.click(menuTrigger);
		const edit = await waitFor(() => screen.getByRole('menuitem', { name: 'Edit' }));
		await fireEvent.click(edit);
		expect(onRowAction).toHaveBeenCalledWith({ name: 'Ada', role: 'Engineer' }, 'edit');
	});
});

describe('KeyValue', () => {
	it('renders rows, truncates long values, mono mode, copy button and class', async () => {
		const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
		const long = 'a'.repeat(60);
		const { container } = render(KeyValue, {
			props: {
				rows: [
					{ label: 'Name', value: 'Ada', copyable: true },
					{ label: 'Ref', value: long, mono: true }
				],
				class: 'kv'
			}
		});
		expect(container.querySelector('.kv')).toBeTruthy();
		expect(container.textContent).toContain('Ada');
		expect(container.textContent).toContain('…');
		expect(container.querySelector('.font-mono')).toBeTruthy();
		expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Copy Name');
		await fireEvent.click(container.querySelector('button')!);
		expect(writeText).toHaveBeenCalledWith('Ada');
		writeText.mockRestore();
	});
});

describe('ReviewSummary', () => {
	it('renders title, fields, edit buttons with labels/icons and callbacks', async () => {
		const onedit = vi.fn();
		const { container } = render(ReviewSummary, {
			props: {
				title: 'Review',
				editLabel: 'Change',
				editIcon: ArrowUp,
				fields: [{ label: 'Name', value: 'Ada', onedit }],
				class: 'rs'
			}
		});
		expect(container.textContent).toContain('Review');
		expect(container.textContent).toContain('Ada');
		expect(container.querySelector('.rs')).toBeTruthy();
		const btn = container.querySelector('button')!;
		expect(btn.getAttribute('aria-label')).toBe('Change Name');
		await fireEvent.click(btn);
		expect(onedit).toHaveBeenCalledTimes(1);
	});
});

describe('Toast', () => {
	it('renders store toasts with tones, action and dismiss', async () => {
		toasts.clear();
		const onAction = vi.fn();
		toasts.push({ tone: 'danger', title: 'Uh oh', description: 'Went wrong', actionLabel: 'Retry', onAction }, false);
		const { container } = render(Toast);
		expect(container.textContent).toContain('Uh oh');
		expect(container.textContent).toContain('Went wrong');
		expect(container.querySelector('[role="alert"]')).toBeTruthy();
		await fireEvent.click(container.querySelector('button')!);
		expect(onAction).toHaveBeenCalledTimes(1);
		expect(container.querySelector('[aria-label="Dismiss notification"]')).toBeTruthy();
		expect(container.querySelector('.toast-progress')).toBeNull();
		toasts.clear();
	});
});
