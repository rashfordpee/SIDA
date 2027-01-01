import { describe, expect, it, vi } from 'vitest';
import { ArrowRight, ArrowUp } from '@lucide/svelte';
import { fireEvent, render, screen } from '@testing-library/svelte';

import Accordion from '$lib/sida/components/Accordion.svelte';
import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
import Breadcrumb from '$lib/sida/components/Breadcrumb.svelte';
import Button from '$lib/sida/components/Button.svelte';
import Card from '$lib/sida/components/Card.svelte';
import Chip from '$lib/sida/components/Chip.svelte';
import ContextControl from '$lib/sida/components/ContextControl.svelte';
import EntityRow from '$lib/sida/components/EntityRow.svelte';
import HotAction from '$lib/sida/components/HotAction.svelte';
import Hyperlink from '$lib/sida/components/Hyperlink.svelte';
import IconButton from '$lib/sida/components/IconButton.svelte';
import NavItem from '$lib/sida/components/NavItem.svelte';
import Pagination from '$lib/sida/components/Pagination.svelte';
import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
import Tabs from '$lib/sida/components/Tabs.svelte';
import { content, snippet } from './helpers';

describe('Accordion', () => {
	const items = [
		{ heading: 'One', body: ['First body'] },
		{ heading: 'Two', body: ['Second body'] }
	];

	it('renders items and opens one section at a time, toggling closed', async () => {
		const { container } = render(Accordion, { props: { items } });
		const buttons = container.querySelectorAll('button');
		expect(buttons).toHaveLength(2);
		expect(buttons[0].getAttribute('aria-expanded')).toBe('false');

		await fireEvent.click(buttons[0]);
		expect(buttons[0].getAttribute('aria-expanded')).toBe('true');
		expect(buttons[1].getAttribute('aria-expanded')).toBe('false');

		await fireEvent.click(buttons[1]);
		expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
		expect(buttons[1].getAttribute('aria-expanded')).toBe('true');

		await fireEvent.click(buttons[1]);
		expect(buttons[1].getAttribute('aria-expanded')).toBe('false');
	});

	it('handles empty items and renders body paragraphs for open section', async () => {
		const empty = render(Accordion, { props: { items: [] } });
		expect(empty.container.querySelectorAll('button')).toHaveLength(0);
		const { container } = render(Accordion, { props: { items } });
		await fireEvent.click(container.querySelector('button')!);
		const regions = container.querySelectorAll('[role="region"]');
		expect(regions[0].className).toContain('grid-rows-[1fr]');
		expect(regions[1].className).toContain('grid-rows-[0fr]');
		expect(container.textContent).toContain('First body');
	});
});

describe('BackNavigation', () => {
	it('derives labels from parent, supports label override, flush and custom icon', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(BackNavigation, { props: { parent: 'Home', onclick } });
		expect(container.textContent).toContain('Back to Home');
		expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Back to Home');
		expect(container.querySelector('.mb-3')).toBeTruthy();
		await fireEvent.click(container.querySelector('button')!);
		expect(onclick).toHaveBeenCalledTimes(1);

		await rerender({ parent: null, label: 'Return', flush: true, icon: ArrowRight });
		expect(container.textContent).toContain('Return');
		expect(container.querySelector('.mb-3')).toBeNull();
		expect(container.querySelector('svg.lucide-arrow-right')).toBeTruthy();
	});

	it('renders an anchor with href and class', async () => {
		const onclick = vi.fn();
		const { container } = render(BackNavigation, { props: { parent: 'Home', href: '/home', onclick, class: 'extra' } });
		const anchor = container.querySelector('a');
		expect(anchor?.getAttribute('href')).toBe('/home');
		expect(anchor?.className).toContain('extra');
		await fireEvent.click(anchor!);
		expect(onclick).toHaveBeenCalled();
	});
});

describe('Breadcrumb', () => {
	it('renders current crumb and fires onNavigate for non-current crumbs', async () => {
		const onNavigate = vi.fn();
		const { container } = render(Breadcrumb, {
			props: { trail: [{ label: 'Home' }, { label: 'Wallet' }, { label: 'Receipt', current: true }], onNavigate, class: 'trail' }
		});
		expect(container.querySelector('[aria-current="page"]')?.textContent).toBe('Receipt');
		const buttons = container.querySelectorAll('button');
		expect(buttons).toHaveLength(2);
		await fireEvent.click(buttons[1]);
		expect(onNavigate).toHaveBeenCalledWith(1);
		expect(container.querySelector('nav')?.className).toContain('trail');
	});

	it('renders empty trail without error', () => {
		const { container } = render(Breadcrumb, { props: { trail: [] } });
		expect(container.querySelector('ol')?.children).toHaveLength(0);
	});
});

describe('Button', () => {
	it('applies variants, sizes, block and custom class distinctly', () => {
		const variants = ['primary', 'secondary', 'ghost', 'danger', 'subtle'] as const;
		const classes = variants.map((variant) => {
			const { container } = render(Button, { props: { variant } });
			return container.querySelector('button')!.className;
		});
		expect(new Set(classes).size).toBe(5);
		const sizes = (['small', 'medium', 'large'] as const).map((size) => {
			const { container } = render(Button, { props: { size } });
			return container.querySelector('button')!.className;
		});
		expect(new Set(sizes).size).toBe(3);
		const { container } = render(Button, { props: { block: true, class: 'custom' } });
		const btn = container.querySelector('button')!;
		expect(btn.className).toContain('w-full');
		expect(btn.className).toContain('custom');
	});

	it('renders icons, handles loading/disabled and type/onclick', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(Button, {
			props: {
				type: 'submit',
				startIcon: snippet('<span data-testid="start">S</span>'),
				endIcon: snippet('<span data-testid="end">E</span>'),
				onclick
			}
		});
		const btn = container.querySelector('button')!;
		expect(btn.getAttribute('type')).toBe('submit');
		expect(container.querySelector('[data-testid="start"]')).toBeTruthy();
		expect(container.querySelector('[data-testid="end"]')).toBeTruthy();
		await fireEvent.click(btn);
		expect(onclick).toHaveBeenCalledTimes(1);

		await rerender({ loading: true, onclick });
		expect(container.querySelector('button')!.disabled).toBe(true);
		expect(container.querySelector('button')!.getAttribute('aria-busy')).toBe('true');
		expect(container.textContent).toContain('Working…');

		const disabled = render(Button, { props: { disabled: true } });
		expect(disabled.container.querySelector('button')!.disabled).toBe(true);
	});

	it('honors disabled and loading on anchor href and forwards user onclick', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(Button, { props: { href: '/target', onclick } });
		const anchor = container.querySelector('a')!;
		expect(anchor.getAttribute('href')).toBe('/target');
		await fireEvent.click(anchor);
		expect(onclick).toHaveBeenCalledTimes(1);

		await rerender({ href: '/target', disabled: true, onclick });
		expect(anchor.getAttribute('aria-disabled')).toBe('true');
		expect(anchor.getAttribute('tabindex')).toBe('-1');
		await fireEvent.click(anchor);
		expect(onclick).toHaveBeenCalledTimes(1);

		await rerender({ href: '/target', loading: true, onclick });
		expect(anchor.getAttribute('aria-busy')).toBe('true');
		await fireEvent.click(anchor);
		expect(onclick).toHaveBeenCalledTimes(1);
	});

	it('renders empty children safely', () => {
		const { container } = render(Button, { props: {} });
		expect(container.querySelector('button')).toBeTruthy();
	});
});

describe('Card', () => {
	it('renders vertical props, image transforms, badge, meta and action', async () => {
		const onAction = vi.fn();
		const { container } = render(Card, {
			props: {
				image: '/img.png',
				alt: 'Alt text',
				eyebrow: 'Guide',
				title: 'Title',
				description: 'Description',
				meta: '5 min',
				actionLabel: 'Open',
				external: true,
				radius: '8',
				density: 'compact',
				imageFocusX: 30,
				imageFocusY: 40,
				imageZoom: 2,
				badgeLabel: 'New',
				onAction,
				class: 'card-extra'
			}
		});
		const article = container.querySelector('article')!;
		expect(article.className).toContain('card-extra');
		expect(article.className).toContain('rounded-[var(--sida-radius-sm)]');
		expect(container.textContent).toContain('Guide');
		expect(container.textContent).toContain('Title');
		expect(container.textContent).toContain('Description');
		expect(container.querySelector('img')?.getAttribute('style')).toContain('object-position: 30% 40%');
		expect(container.querySelector('img')?.className).toContain('object-cover');
		const btn = container.querySelector('button')!;
		await fireEvent.click(btn);
		expect(onAction).toHaveBeenCalled();
	});

	it('renders horizontal variant and children overriding description/meta/action', () => {
		const { container } = render(Card, {
			props: {
				variant: 'horizontal',
				image: '/img.png',
				title: 'H',
				description: 'Hidden description',
				actionLabel: 'Action',
				children: snippet('<p data-testid="body">Custom body</p>')
			}
		});
		const article = container.querySelector('article')!;
		expect(article.className).toContain('@container');
		const layout = article.firstElementChild as HTMLElement;
		expect(layout.className).toContain('flex-col');
		expect(layout.className).toContain('@md:flex-row');
		const img = layout.querySelector('img')!;
		expect(img.className).toContain('object-contain');
		expect(img.className).not.toContain('object-cover');
		expect(layout.querySelector('[data-testid="body"]')).toBeTruthy();
		expect(container.querySelector('[data-testid="body"]')).toBeTruthy();
		expect(container.textContent).not.toContain('Hidden description');
		expect(container.querySelector('button')).toBeNull();
	});
});

describe('Chip', () => {
	it('defaults to selectable chip with selected/onchange working and no remove button', async () => {
		const onchange = vi.fn();
		const { container } = render(Chip, { props: { label: 'Filter', onchange, class: 'custom' } });
		const control = container.querySelector('[role="checkbox"]')!;
		expect(control.getAttribute('aria-checked')).toBe('false');
		expect(container.querySelector('[aria-label="Remove Filter"]')).toBeNull();
		expect(container.querySelector('span')?.className).toContain('custom');
		expect(container.querySelector('span')?.className).toContain('border-line-default');
		await fireEvent.click(control);
		expect(control.getAttribute('aria-checked')).toBe('true');
		expect(onchange).toHaveBeenCalledWith(true);
	});

	it('reflects initial selected, tone, class and removable on chip and tag', async () => {
		const onremove = vi.fn();
		const selected = render(Chip, { props: { label: 'On', selected: true, tone: 'accent', class: 'c' } });
		expect(selected.container.querySelector('[role="checkbox"]')?.getAttribute('aria-checked')).toBe('true');
		const root = selected.container.firstElementChild as HTMLElement;
		expect(root.className).toContain('border-transparent');
		expect(root.className).not.toContain('border-accent');
		expect(root.className).toContain('c');

		const removable = render(Chip, { props: { label: 'Remove me', removable: true, onremove } });
		const removeBtn = removable.container.querySelector('[aria-label="Remove Remove me"]')!;
		expect(removeBtn).toBeTruthy();
		await fireEvent.click(removeBtn);
		expect(onremove).toHaveBeenCalledTimes(1);

		const tag = render(Chip, { props: { label: 'Tag', variant: 'tag', removable: true, tone: 'accent', onremove } });
		expect(tag.container.querySelector('[role="checkbox"]')).toBeNull();
		expect(tag.container.textContent).toContain('Tag');
		await fireEvent.click(tag.container.querySelector('[aria-label="Remove Tag"]')!);
		expect(tag.container.textContent).toContain('Tag removed');
		expect(onremove).toHaveBeenCalledTimes(2);
	});
});

describe('ContextControl', () => {
	it('renders label, extra, icon, chevron, size, class and fires onclick', async () => {
		const onclick = vi.fn();
		const { container } = render(ContextControl, {
			props: {
				label: 'Main',
				extra: 'Campus',
				icon: snippet('<span data-testid="lead" />'),
				chevronIcon: ArrowUp,
				size: 'sm',
				class: 'ctx',
				onclick
			}
		});
		const btn = container.querySelector('button')!;
		expect(container.textContent).toContain('Main');
		expect(container.textContent).toContain('Campus');
		expect(container.querySelector('[data-testid="lead"]')).toBeTruthy();
		expect(container.querySelector('svg.lucide-arrow-up')).toBeTruthy();
		expect(btn.className).toContain('min-h-9');
		expect(btn.className).toContain('ctx');
		await fireEvent.click(btn);
		expect(onclick).toHaveBeenCalledTimes(1);
	});
});

describe('EntityRow', () => {
	it('renders name/meta/avatar/action and row click, but ignores nested button click', async () => {
		const onclick = vi.fn();
		const nested = vi.fn();
		const { container } = render(EntityRow, {
			props: {
				name: 'Ada Lovelace',
				meta: 'Engineer',
				avatar: snippet('<span data-testid="avatar" />'),
				action: snippet('<button data-testid="nested" onmousedown="window.__nested=1">Act</button>'),
				onclick,
				class: 'row'
			}
		});
		expect(container.querySelector('[data-testid="avatar"]')).toBeTruthy();
		expect(container.textContent).toContain('Ada Lovelace');
		expect(container.textContent).toContain('Engineer');
		const root = container.querySelector('button.row') as HTMLElement;
		await fireEvent.click(root);
		expect(onclick).toHaveBeenCalledTimes(1);

		const nestedBtn = container.querySelector('[data-testid="nested"]') as HTMLElement;
		nestedBtn.addEventListener('click', nested);
		await fireEvent.click(nestedBtn);
		expect(nested).toHaveBeenCalled();
		expect(onclick).toHaveBeenCalledTimes(1);
	});

	it('renders href anchor with row guard and plain div without handlers', async () => {
		const onclick = vi.fn();
		const { container } = render(EntityRow, {
			props: {
				name: 'Link row',
				href: '/detail',
				onclick,
				action: snippet('<a data-testid="nested-link" href="/other">Other</a>')
			}
		});
		const anchor = container.querySelector('a')!;
		expect(anchor.getAttribute('href')).toBe('/detail');
		await fireEvent.click(container.querySelector('[data-testid="nested-link"]')!);
		expect(onclick).not.toHaveBeenCalled();
		await fireEvent.click(anchor);
		expect(onclick).toHaveBeenCalledTimes(1);

		const plain = render(EntityRow, { props: { name: 'Plain' } });
		expect(plain.container.querySelector('div')?.textContent).toContain('Plain');
	});
});

describe('HotAction', () => {
	it('renders label, icon, sizes, disabled and fires onclick', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(HotAction, {
			props: { label: 'Run', icon: snippet('<span data-testid="hi" />'), size: 'sm', onclick, class: 'hot' }
		});
		const btn = container.querySelector('button')!;
		expect(container.querySelector('[data-testid="hi"]')).toBeTruthy();
		expect(btn.className).toContain('min-h-9');
		expect(btn.className).toContain('hot');
		await fireEvent.click(btn);
		expect(onclick).toHaveBeenCalled();
		await rerender({ label: 'Run', disabled: true, size: 'md' });
		expect(container.querySelector('button')!.disabled).toBe(true);
		expect(container.querySelector('button')!.className).toContain('min-h-11');
	});
});

describe('Hyperlink', () => {
	it('renders anchor with href, children, onclick and class', async () => {
		const onclick = vi.fn();
		const { container } = render(Hyperlink, {
			props: { href: '/docs', onclick, class: 'link', children: snippet('<span>Read docs</span>') }
		});
		const a = container.querySelector('a')!;
		expect(a.getAttribute('href')).toBe('/docs');
		expect(a.className).toContain('link');
		await fireEvent.click(a);
		expect(onclick).toHaveBeenCalled();
	});
});

describe('IconButton', () => {
	it('supports variants, sizes, disabled, label and rest onclick', async () => {
		const variants = ['default', 'subtle', 'ghost', 'danger', 'accent'] as const;
		const classes = variants.map((variant) => {
			const { container } = render(IconButton, { props: { label: 'L', variant, children: content() } });
			return container.querySelector('button')!.className;
		});
		expect(new Set(classes).size).toBe(5);
		const onclick = vi.fn();
		const { container } = render(IconButton, {
			props: { label: 'Close', size: 'large', disabled: true, class: 'ib', children: snippet('<span data-testid="ic" />'), onclick }
		});
		const btn = container.querySelector('button')!;
		expect(btn.getAttribute('aria-label')).toBe('Close');
		expect(btn.className).toContain('size-12');
		expect(btn.className).toContain('ib');
		expect(btn.disabled).toBe(true);
		expect(container.querySelector('[data-testid="ic"]')).toBeTruthy();
		const enabled = render(IconButton, { props: { label: 'Go', children: content(), onclick } });
		await fireEvent.click(enabled.container.querySelector('button')!);
		expect(onclick).toHaveBeenCalledTimes(1);
	});
});

describe('NavItem', () => {
	it('renders leaf states, badge, collapsed, disabled and class', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(NavItem, {
			props: { label: 'Home', active: true, badge: '3', onclick, class: 'nav-extra' }
		});
		const btn = container.querySelector('button')!;
		expect(btn.getAttribute('aria-current')).toBe('page');
		expect(container.textContent).toContain('Home');
		expect(container.textContent).toContain('3');
		expect(btn.className).toContain('nav-extra');
		await fireEvent.click(btn);
		expect(onclick).toHaveBeenCalled();

		await rerender({ label: 'Home', disabled: true, collapsed: true });
		const collapsed = container.querySelector('button')!;
		expect(collapsed.disabled).toBe(true);
		expect(collapsed.getAttribute('aria-label')).toBe('Home');
		expect(collapsed.textContent).not.toContain('Home');
	});

	it('renders href anchor, blocks disabled href, and supports expandable children', async () => {
		const onclick = vi.fn();
		const { container, rerender } = render(NavItem, { props: { label: 'Docs', href: '/docs', onclick } });
		expect(container.querySelector('a')?.getAttribute('href')).toBe('/docs');
		await fireEvent.click(container.querySelector('a')!);
		expect(onclick).toHaveBeenCalledTimes(1);
		await rerender({ label: 'Docs', href: '/docs', disabled: true, onclick });
		expect(container.querySelector('a')?.getAttribute('aria-disabled')).toBe('true');
		expect(container.querySelector('a')?.getAttribute('tabindex')).toBe('-1');

		const child = render(NavItem, {
			props: {
				label: 'Parent',
				expanded: false,
				children: snippet('<button>Child</button>'),
				onclick
			}
		});
		const parentBtn = child.container.querySelector('button')!;
		expect(parentBtn.getAttribute('aria-expanded')).toBe('false');
		expect(parentBtn.getAttribute('aria-controls')).toBeTruthy();
		await fireEvent.click(parentBtn);
		expect(parentBtn.getAttribute('aria-expanded')).toBe('true');
		expect(child.container.querySelector('[data-sida-nav-children]')?.className).toContain('flex');
	});
});

describe('Pagination', () => {
	it('renders page summary, page buttons and fires page changes', async () => {
		const { container } = render(Pagination, { props: { total: 100, perPage: 10, page: 1, class: 'pg' } });
		expect(container.textContent).toContain('Showing 1–10 of 100');
		expect(container.querySelector('nav')?.className).toContain('pg');
		expect((container.querySelector('[aria-label="Previous page"]') as HTMLButtonElement).disabled).toBe(true);
		expect((container.querySelector('[aria-label="Next page"]') as HTMLButtonElement).disabled).toBe(false);
		const pageButtons = Array.from(container.querySelectorAll('button')).filter((b) => b.textContent?.trim() === '2');
		await fireEvent.click(pageButtons[0]);
		expect(container.textContent).toContain('Showing 11–20 of 100');
		expect(container.querySelector('[aria-current="page"]')?.textContent).toBe('2');
	});

	it('never hangs for perPage=0 or negative and clamps out-of-range page', () => {
		const zero = render(Pagination, { props: { total: 25, perPage: 0, page: 1 } });
		expect(zero.container.textContent).toContain('Showing 1–25 of 25');
		expect(zero.container.querySelectorAll('[aria-current="page"]')).toHaveLength(1);

		const negative = render(Pagination, { props: { total: 10, perPage: -5, page: 1 } });
		expect(negative.container.textContent).toContain('Showing 1–10 of 10');

		const high = render(Pagination, { props: { total: 100, perPage: 10, page: 999 } });
		expect(high.container.textContent).toContain('Showing 91–100 of 100');
		expect(high.container.querySelector('[aria-current="page"]')?.textContent).toBe('10');

		const empty = render(Pagination, { props: { total: 0 } });
		expect(empty.container.textContent).toContain('Showing 0–0 of 0');
	});
});

describe('StepIndicator', () => {
	it('renders 1-based current step, progress and complete state', async () => {
		const { container, rerender } = render(StepIndicator, {
			props: { steps: [{ label: 'Details' }, { label: 'Review' }, { label: 'Submit' }], current: 1, class: 'steps' }
		});
		expect(container.textContent).toContain('Step 1: Details');
		expect(container.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('33');
		expect(container.querySelector('.steps')).toBeTruthy();
		await rerender({ steps: [{ label: 'Details' }, { label: 'Review' }], current: 2, completeLabel: 'Done', ariaLabel: 'Progress' });
		expect(container.textContent).toContain('Step 2: Review');
		expect(container.textContent).toContain('Done');
		expect(container.querySelector('[role="progressbar"]')?.getAttribute('aria-label')).toBe('Progress');
	});

	it('handles empty steps without crashing', () => {
		const { container } = render(StepIndicator, { props: { steps: [], current: 1 } });
		expect(container.textContent).toContain('Step 1:');
	});
});

describe('Tabs', () => {
	const items = [
		{ id: 'one', label: 'One' },
		{ id: 'two', label: 'Two' },
		{ id: 'three', label: 'Three', disabled: true }
	];

	it('marks active tab, supports click, disabled items, idPrefix, label and class', async () => {
		const { container, rerender } = render(Tabs, {
			props: { items, value: 'one', idPrefix: 'x', label: 'Sections', class: 'tabs-extra' }
		});
		const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
		expect(tabs[0].getAttribute('aria-selected')).toBe('true');
		expect(tabs[0].getAttribute('id')).toBe('x-tab-one');
		expect(container.querySelector('[role="tablist"]')?.getAttribute('aria-label')).toBe('Sections');
		expect(container.querySelector('[role="tablist"]')?.className).toContain('tabs-extra');
		expect(tabs[2].disabled).toBe(true);
		await fireEvent.click(tabs[1]);
		expect(tabs[1].getAttribute('aria-selected')).toBe('true');
		await rerender({ items, value: 'two', activeIndicator: 'background', density: 'compact' });
		expect(tabs[1].className).toContain('bg-accent-subtle');
		expect(tabs[1].className).toContain('text-[13px]');
	});

	it('navigates with arrow keys and skips disabled tabs', async () => {
		const { container } = render(Tabs, { props: { items: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C', disabled: true }], value: 'a' } });
		const tablist = container.querySelector('[role="tablist"]')!;
		await fireEvent.keyDown(tablist, { key: 'ArrowRight' });
		expect(container.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected')).toBe('true');
		await fireEvent.keyDown(tablist, { key: 'ArrowRight' });
		expect(container.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected')).toBe('true');
		await fireEvent.keyDown(tablist, { key: 'Home' });
		expect(container.querySelectorAll('[role="tab"]')[0].getAttribute('aria-selected')).toBe('true');
	});
});
