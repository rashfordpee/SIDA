import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import { LayoutDashboard } from '@lucide/svelte';
import { page } from '$app/state';
import AppShell from '$lib/sida/shell/AppShell.svelte';
import AppHeader from '$lib/sida/shell/AppHeader.svelte';
import SideNav from '$lib/sida/shell/SideNav.svelte';
import PageHeader from '$lib/sida/shell/PageHeader.svelte';
import AppShellFixture from './AppShellFixture.svelte';
import { snippet } from './helpers';
import { applyProductTheme, defineProduct } from '$lib/sida/config/register';
import { products } from '$lib/sida/config';
import { __triggerAfterNavigate } from './mocks/app-navigation';

const ACCENT = {
	accent: '#0d7c43',
	accentHover: '#0b6b3a',
	accentActive: '#095b31',
	accentSubtle: '#e4f5ec',
	accentBorder: '#a9ddc0',
	accentText: '#0c7742',
	accentContrast: '#ffffff',
	accentSubtle40: 'rgba(228, 245, 236, 0.4)'
};

beforeEach(() => localStorage.clear());
afterEach(() => localStorage.clear());

describe('AppShell', () => {
	it('renders header, nav and children snippets', () => {
		const { container } = render(AppShell, {
			props: {
				header: snippet('<span>App header</span>'),
				nav: snippet('<nav aria-label="Fixture nav">Nav links</nav>'),
				children: snippet('<p>Main body</p>')
			}
		});
		expect(container.textContent).toContain('App header');
		expect(container.textContent).toContain('Nav links');
		expect(container.textContent).toContain('Main body');
	});

	it('opens the mobile drawer from AppHeader and closes after navigation', async () => {
		render(AppShellFixture);
		const menuButton = screen.getByRole('button', { name: 'Open navigation' });
		await fireEvent.click(menuButton);
		const dialog = await waitFor(() => screen.getByRole('dialog'));
		const projectsLink = within(dialog).getByRole('link', { name: /Projects/ });
		expect(projectsLink.getAttribute('href')).toBe('/projects');
		await fireEvent.click(projectsLink);
		await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 1500 });
	});

	it('closes the mobile drawer on route change', async () => {
		render(AppShellFixture);
		await fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
		await waitFor(() => screen.getByRole('dialog'));
		__triggerAfterNavigate();
		await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 1500 });
	});

	it('renders the skip link and focusable main target', () => {
		const { container } = render(AppShell, { props: { children: snippet('<p>Body</p>') } });
		const skip = container.querySelector('a[href="#main"]');
		expect(skip?.textContent?.trim()).toBe('Skip to content');
		const main = container.querySelector('main#main');
		expect(main).toBeTruthy();
		expect(main?.getAttribute('tabindex')).toBe('-1');
	});

	it('renders the aside, toggles it, and hides it from accessibility when collapsed', async () => {
		const { container } = render(AppShellFixture, {
			props: { aside: snippet('<p>Aside panel content</p>') }
		});
		const aside = container.querySelector('aside[aria-label="Aside"]') as HTMLElement;
		expect(aside).toBeTruthy();
		expect(aside.textContent).toContain('Aside panel content');
		expect(aside.className).toContain('w-80');
		expect(aside.getAttribute('aria-hidden')).toBe('false');
		const toggle = screen.getByRole('button', { name: 'Collapse aside' });
		expect(toggle.getAttribute('aria-expanded')).toBe('true');
		await fireEvent.click(toggle);
		expect(aside.className).toContain('w-0');
		expect(aside.getAttribute('aria-hidden')).toBe('true');
		expect((aside as HTMLElement & { inert: boolean }).inert).toBe(true);
		expect(screen.getByRole('button', { name: 'Expand aside' }).getAttribute('aria-expanded')).toBe('false');
	});

	it('places the desktop nav toggle in the right cluster after the brand/title', () => {
		const { container } = render(AppShellFixture, {
			props: {
				user: { name: 'Ada Lovelace' },
				profileSlot: 'header',
				actions: snippet('<button type="button">Action</button>'),
				aside: snippet('<p>Aside panel</p>')
			}
		});
		const header = container.querySelector('header') as HTMLElement;
		const rightCluster = header.lastElementChild as HTMLElement;
		expect(header.children[0].getAttribute('aria-label')).toBe('Open navigation');
		expect(header.children[1].textContent).toContain('Demo App');
		expect(rightCluster.className).toContain('ml-auto');
		expect(header.children[0].contains(screen.getByRole('button', { name: 'Collapse navigation' }))).toBe(false);
		expect(header.children[1].contains(screen.getByRole('button', { name: 'Collapse navigation' }))).toBe(false);
		const ordered = [
			within(rightCluster).getByRole('button', { name: 'Action' }),
			within(rightCluster).getByRole('button', { name: 'Collapse navigation' }),
			within(rightCluster).getByRole('button', { name: 'Collapse aside' }),
			within(rightCluster).getByText('Ada Lovelace')
		];
		for (let i = 0; i < ordered.length - 1; i++) {
			expect(
				ordered[i].compareDocumentPosition(ordered[i + 1]) & Node.DOCUMENT_POSITION_FOLLOWING
			).toBeTruthy();
		}
		expect(screen.getByRole('button', { name: 'Collapse navigation' }).getAttribute('aria-expanded')).toBe('true');
		expect(screen.getByRole('button', { name: 'Collapse aside' }).getAttribute('aria-expanded')).toBe('true');
	});

	it('collapses the desktop nav to an icon rail via AppHeader', async () => {
		const { container } = render(AppShellFixture);
		const sidebar = container.querySelector('aside') as HTMLElement;
		expect(sidebar.className).toContain('w-64');
		expect(screen.queryByRole('button', { name: 'Collapse aside' })).toBeNull();
		const toggle = screen.getByRole('button', { name: 'Collapse navigation' });
		expect(toggle.getAttribute('aria-expanded')).toBe('true');
		await fireEvent.click(toggle);
		expect(sidebar.className).toContain('w-[var(--sida-nav-collapsed)]');
		expect(screen.getByRole('button', { name: 'Expand navigation' }).getAttribute('aria-expanded')).toBe('false');
		expect(container.querySelector('a[href="/"]')?.getAttribute('aria-label')).toBe('Overview');
	});

	it('places the auto profile row in navFooter by default and not in the header', async () => {
		const { container } = render(AppShellFixture, {
			props: { user: { name: 'Ada Lovelace' } }
		});
		const header = container.querySelector('header') as HTMLElement;
		expect(header.textContent).not.toContain('Ada Lovelace');
		expect(container.textContent).toContain('Ada Lovelace');
		expect(container.textContent?.match(/Ada Lovelace/g)?.length).toBe(1);
		await fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
		const dialog = await waitFor(() => screen.getByRole('dialog'));
		expect(within(dialog).getByText('Ada Lovelace')).toBeTruthy();
	});

	it('moves the profile to AppHeader when profileSlot is header and omits the footer row', () => {
		const { container } = render(AppShellFixture, {
			props: { user: { name: 'Ada Lovelace' }, profileSlot: 'header' }
		});
		const header = container.querySelector('header') as HTMLElement;
		expect(header.textContent).toContain('Ada Lovelace');
		expect(container.textContent?.match(/Ada Lovelace/g)?.length).toBe(1);
	});

	it('lets AppShell context user win over a direct AppHeader user when profileSlot is navFooter', () => {
		const { container } = render(AppShellFixture, {
			props: {
				user: { name: 'Ada Lovelace' },
				headerUser: { name: 'Grace Hopper' }
			}
		});
		const header = container.querySelector('header') as HTMLElement;
		expect(header.textContent).not.toContain('Ada Lovelace');
		expect(header.textContent).not.toContain('Grace Hopper');
		expect(container.textContent).toContain('Ada Lovelace');
	});

	it('lets custom navFooter override the auto profile row in sidebar and drawer footer', async () => {
		const { container } = render(AppShellFixture, {
			props: {
				user: { name: 'Ada Lovelace' },
				navFooter: snippet('<p data-testid="custom-footer">Custom footer</p>')
			}
		});
		expect(container.textContent).toContain('Custom footer');
		expect(container.textContent).not.toContain('Ada Lovelace');
		await fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
		const dialog = await waitFor(() => screen.getByRole('dialog'));
		expect(within(dialog).getByTestId('custom-footer')).toBeTruthy();
	});

	it('reads and persists nav and aside collapse state in localStorage', async () => {
		localStorage.setItem('sida:shell:navCollapsed', 'true');
		localStorage.setItem('sida:shell:asideOpen', 'false');
		const { container } = render(AppShellFixture, {
			props: { aside: snippet('<p>Aside panel</p>') }
		});
		const sidebar = container.querySelector('aside') as HTMLElement;
		const aside = container.querySelector('aside[aria-label="Aside"]') as HTMLElement;
		await waitFor(() => expect(sidebar.className).toContain('w-[var(--sida-nav-collapsed)]'));
		await waitFor(() => expect(aside.className).toContain('w-0'));
		await fireEvent.click(screen.getByRole('button', { name: 'Expand navigation' }));
		await waitFor(() => expect(localStorage.getItem('sida:shell:navCollapsed')).toBe('false'));
		await fireEvent.click(screen.getByRole('button', { name: 'Expand aside' }));
		await waitFor(() => expect(localStorage.getItem('sida:shell:asideOpen')).toBe('true'));
	});
});

describe('AppHeader', () => {
	it('renders title, user, actions and handles menu toggle', async () => {
		const onmenu = vi.fn();
		const { container } = render(AppHeader, {
			props: {
				title: 'Acme Console',
				user: { name: 'Ada Lovelace' },
				actions: snippet('<button type="button">Action</button>'),
				onmenu
			}
		});
		expect(container.textContent).toContain('Acme Console');
		expect(container.textContent).toContain('Ada Lovelace');
		expect([...container.querySelectorAll('span')].some((el) => el.textContent?.trim() === 'AL')).toBe(true);
		expect(screen.getByRole('button', { name: 'Action' })).toBeTruthy();
		const menuButton = screen.getByRole('button', { name: 'Open navigation' });
		await fireEvent.click(menuButton);
		expect(onmenu).toHaveBeenCalledTimes(1);
	});

	it('prefers brand snippet over title', () => {
		const { container } = render(AppHeader, {
			props: { title: 'Ignored title', brand: snippet('<span>Custom brand</span>') }
		});
		expect(container.textContent).toContain('Custom brand');
		expect(container.textContent).not.toContain('Ignored title');
	});
});

describe('SideNav', () => {
	const items = [
		{ href: '/', label: 'Overview', icon: LayoutDashboard },
		{ href: '/projects', label: 'Projects', badge: '2' },
		{
			href: '/reports',
			label: 'Workspace',
			children: [{ href: '/reports', label: 'Reports' }]
		}
	];

	it('renders leaf items using NavItem with active state and badge', () => {
		const { container } = render(SideNav, { props: { items, active: '/projects' } });
		const nav = container.querySelector('nav[aria-label="Main navigation"]');
		expect(nav).toBeTruthy();
		expect(container.querySelector('a[href="/projects"]')?.getAttribute('aria-current')).toBe('page');
		expect(container.querySelector('a[href="/"]')?.getAttribute('aria-current')).toBeNull();
		expect(container.textContent).toContain('2');
		expect(container.querySelector('[data-sida-nav-item]')).toBeTruthy();
	});

	it('expands groups, opens the active ancestor and toggles collapsed rows', async () => {
		const { container } = render(SideNav, { props: { items, active: '/reports' } });
		const group = container.querySelector('button[aria-expanded]') as HTMLButtonElement;
		expect(group.getAttribute('aria-expanded')).toBe('true');
		expect(container.querySelector('a[href="/reports"]')?.getAttribute('aria-current')).toBe('page');
		await fireEvent.click(group);
		expect(group.getAttribute('aria-expanded')).toBe('false');
		await fireEvent.click(group);
		expect(group.getAttribute('aria-expanded')).toBe('true');
	});

	it('derives the active item from the current page URL when active is omitted', () => {
		const pageMock = page as unknown as { url: URL };
		const previous = pageMock.url;
		try {
			pageMock.url = new URL('http://localhost/projects');
			const { container } = render(SideNav, { props: { items } });
			expect(container.querySelector('a[href="/projects"]')?.getAttribute('aria-current')).toBe('page');
		} finally {
			pageMock.url = previous;
		}
	});
});

describe('PageHeader', () => {
	it('renders title, description and actions snippet', () => {
		const { container } = render(PageHeader, {
			props: {
				title: 'Projects',
				description: 'Manage your workspace projects.',
				actions: snippet('<button type="button">New</button>')
			}
		});
		expect(container.querySelector('h1')?.textContent).toBe('Projects');
		expect(container.textContent).toContain('Manage your workspace projects.');
		expect(screen.getByRole('button', { name: 'New' })).toBeTruthy();
	});
});

describe('defineProduct identity + applyProductTheme', () => {
	it('returns a simplified identity without touching the registry and validates accents', () => {
		const before = Object.keys(products).length;
		const identity = defineProduct({ name: 'Acme', accent: ACCENT });
		expect(identity).toEqual({ name: 'Acme', accent: ACCENT });
		expect(Object.keys(products).length).toBe(before);
		expect(() => defineProduct({ accent: { ...ACCENT, accent: '' } })).toThrow(
			/invalid product identity/
		);
	});

	it('keeps the legacy defineProduct validation path intact', () => {
		expect(() => defineProduct({ id: 'broken' } as never)).toThrow(/invalid product "broken"/);
	});

	it('applies and clears accent CSS custom properties on documentElement', () => {
		const identity = defineProduct({ name: 'Acme', accent: ACCENT });
		try {
			applyProductTheme(identity, 'light');
			const root = document.documentElement;
			expect(root.style.getPropertyValue('--sida-product-accent')).toBe('#0d7c43');
			expect(root.style.getPropertyValue('--sida-product-accent-subtle')).toBe('#e4f5ec');
			applyProductTheme({});
			expect(root.style.getPropertyValue('--sida-product-accent')).toBe('');
			expect(root.style.getPropertyValue('--sida-product-accent-subtle')).toBe('');
		} finally {
			applyProductTheme({});
		}
	});
});
