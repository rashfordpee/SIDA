import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import { LayoutDashboard, Settings } from '@lucide/svelte';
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

const originalMatchMedia = window.matchMedia;

function setMatchMedia(desktop: boolean) {
	window.matchMedia = vi.fn((query: string) => ({
		matches: query.includes('min-width') ? desktop : false,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn()
	})) as unknown as typeof window.matchMedia;
}

beforeEach(() => {
	localStorage.clear();
	setMatchMedia(true);
});
afterEach(() => {
	localStorage.clear();
	window.matchMedia = originalMatchMedia;
});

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
		const toggle = screen.getByRole('button', { name: 'Close aside' });
		expect(toggle.getAttribute('aria-expanded')).toBe('true');
		expect(toggle.querySelector('svg.lucide-panel-right')).toBeTruthy();
		await fireEvent.click(toggle);
		expect(aside.className).toContain('w-0');
		expect(aside.getAttribute('aria-hidden')).toBe('true');
		expect((aside as HTMLElement & { inert: boolean }).inert).toBe(true);
		const closedToggle = screen.getByRole('button', { name: 'Open aside' });
		expect(closedToggle.getAttribute('aria-expanded')).toBe('false');
		expect(closedToggle.querySelector('svg.lucide-bell')).toBeTruthy();
	});

	it('renders no nav toggle in AppHeader and keeps aside in the right cluster', () => {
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
		expect(header.children).toHaveLength(3);
		expect(header.children[0].getAttribute('aria-label')).toBe('Open navigation');
		expect(header.children[1].textContent).toContain('Demo App');
		expect(within(header).queryByRole('button', { name: 'Collapse navigation' })).toBeNull();
		expect(within(header).queryByRole('button', { name: 'Expand navigation' })).toBeNull();
		expect(rightCluster.className).toContain('ml-auto');
		const ordered = [
			within(rightCluster).getByRole('button', { name: 'Action' }),
			within(rightCluster).getByRole('button', { name: 'Close aside' }),
			within(rightCluster).getByText('Ada Lovelace')
		];
		for (let i = 0; i < ordered.length - 1; i++) {
			expect(
				ordered[i].compareDocumentPosition(ordered[i + 1]) & Node.DOCUMENT_POSITION_FOLLOWING
			).toBeTruthy();
		}
		expect(screen.getByRole('button', { name: 'Close aside' }).getAttribute('aria-expanded')).toBe('true');
	});

	it('opens the mobile aside drawer while keeping asideIcon (Bell) on open', async () => {
		setMatchMedia(false);
		render(AppShellFixture, {
			props: {
				aside: snippet('<p>Notifications content</p>'),
				asideTitle: 'Notifications'
			}
		});
		const openToggle = await waitFor(() => screen.getByRole('button', { name: 'Open aside' }));
		expect(openToggle.getAttribute('aria-expanded')).toBe('false');
		expect(openToggle.querySelector('svg.lucide-bell')).toBeTruthy();
		expect(openToggle.querySelector('svg.lucide-panel-right')).toBeNull();
		await fireEvent.click(openToggle);
		const dialog = await waitFor(() => screen.getByRole('dialog', { name: 'Notifications' }));
		expect(dialog.textContent).toContain('Notifications content');
		expect(dialog.className).toContain('right-0');
		const closeToggle = screen.getByRole('button', { name: 'Close aside' });
		expect(closeToggle.getAttribute('aria-expanded')).toBe('true');
		expect(closeToggle.querySelector('svg.lucide-bell')).toBeTruthy();
		expect(closeToggle.querySelector('svg.lucide-panel-right')).toBeNull();
		await fireEvent.click(closeToggle);
		await waitFor(() =>
			expect(screen.getByRole('button', { name: 'Open aside' }).getAttribute('aria-expanded')).toBe('false')
		);
		expect(screen.getByRole('button', { name: 'Open aside' }).querySelector('svg.lucide-bell')).toBeTruthy();
		await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Notifications' })).toBeNull(), {
			timeout: 1200
		});
	});

	it('uses asideIcon on mobile closed and keeps it on open', async () => {
		setMatchMedia(false);
		render(AppShellFixture, {
			props: { aside: snippet('<p>Aside</p>'), asideIcon: Settings }
		});
		const toggle = await waitFor(() => screen.getByRole('button', { name: 'Open aside' }));
		expect(toggle.querySelector('svg.lucide-settings')).toBeTruthy();
		expect(toggle.querySelector('svg.lucide-bell')).toBeNull();
		await fireEvent.click(toggle);
		const closeToggle = screen.getByRole('button', { name: 'Close aside' });
		expect(closeToggle.querySelector('svg.lucide-settings')).toBeTruthy();
		expect(closeToggle.querySelector('svg.lucide-panel-right')).toBeNull();
	});

	it('uses asideIcon closed and PanelRight open on desktop, tracking the pane state', async () => {
		const { container } = render(AppShellFixture, {
			props: { aside: snippet('<p>Aside</p>'), asideOpen: false }
		});
		const aside = container.querySelector('aside[aria-label="Aside"]') as HTMLElement;
		const openToggle = await waitFor(() => screen.getByRole('button', { name: 'Open aside' }));
		expect(openToggle.getAttribute('aria-expanded')).toBe('false');
		expect(openToggle.querySelector('svg.lucide-bell')).toBeTruthy();
		expect(openToggle.querySelector('svg.lucide-panel-right')).toBeNull();
		expect(aside.className).toContain('w-0');
		await fireEvent.click(openToggle);
		const closeToggle = screen.getByRole('button', { name: 'Close aside' });
		expect(closeToggle.getAttribute('aria-expanded')).toBe('true');
		expect(closeToggle.querySelector('svg.lucide-panel-right')).toBeTruthy();
		expect(closeToggle.querySelector('svg.lucide-bell')).toBeNull();
		expect(aside.className).toContain('w-80');
		await fireEvent.click(closeToggle);
		const reopened = screen.getByRole('button', { name: 'Open aside' });
		expect(reopened.getAttribute('aria-expanded')).toBe('false');
		expect(reopened.querySelector('svg.lucide-bell')).toBeTruthy();
	});

	it('overrides the desktop closed asideIcon and swaps to PanelRight when open', async () => {
		render(AppShellFixture, {
			props: { aside: snippet('<p>Aside</p>'), asideIcon: Settings, asideOpen: false }
		});
		const openToggle = await waitFor(() => screen.getByRole('button', { name: 'Open aside' }));
		expect(openToggle.querySelector('svg.lucide-settings')).toBeTruthy();
		expect(openToggle.querySelector('svg.lucide-bell')).toBeNull();
		await fireEvent.click(openToggle);
		const closeToggle = screen.getByRole('button', { name: 'Close aside' });
		expect(closeToggle.querySelector('svg.lucide-panel-right')).toBeTruthy();
		expect(closeToggle.querySelector('svg.lucide-settings')).toBeNull();
	});

	it('closes the mobile aside drawer via backdrop, Escape and route change', async () => {
		setMatchMedia(false);
		render(AppShellFixture, {
			props: { aside: snippet('<p>Aside content</p>') }
		});
		const openDrawer = async () => {
			await fireEvent.click(await waitFor(() => screen.getByRole('button', { name: 'Open aside' })));
			return waitFor(() => screen.getByRole('dialog', { name: 'Panel' }));
		};
		const waitClosed = async () => {
			await waitFor(() =>
				expect(screen.getByRole('button', { name: 'Open aside' }).getAttribute('aria-expanded')).toBe('false')
			);
			await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Panel' })).toBeNull(), {
				timeout: 1200
			});
		};

		let dialog = await openDrawer();
		await fireEvent.click(dialog.previousElementSibling as HTMLElement);
		await waitClosed();

		dialog = await openDrawer();
		expect(dialog.textContent).toContain('Aside content');
		await fireEvent.keyDown(window, { key: 'Escape' });
		await waitClosed();

		await openDrawer();
		__triggerAfterNavigate();
		await waitClosed();
	});

	it('keeps the mobile nav drawer labels expanded when the desktop nav is collapsed', async () => {
		localStorage.setItem('sida:shell:navCollapsed', 'true');
		setMatchMedia(false);
		render(AppShellFixture);
		await fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
		const dialog = await waitFor(() => screen.getByRole('dialog', { name: 'Navigation' }));
		expect(within(dialog).queryByRole('button', { name: 'Collapse navigation' })).toBeNull();
		expect(within(dialog).queryByRole('button', { name: 'Expand navigation' })).toBeNull();
		expect(within(dialog).getByText('Overview')).toBeTruthy();
		expect(within(dialog).getByText('Projects')).toBeTruthy();
	});

	it('collapses the desktop nav from the sidebar footer rail toggle', async () => {
		const { container } = render(AppShellFixture, {
			props: { user: { name: 'Ada Lovelace' } }
		});
		const sidebar = container.querySelector('aside') as HTMLElement;
		expect(sidebar.className).toContain('w-[var(--sida-nav-expanded)]');
		expect(screen.queryByRole('button', { name: 'Collapse aside' })).toBeNull();
		const toggle = within(sidebar).getByRole('button', { name: 'Collapse navigation' });
		expect(toggle.getAttribute('aria-expanded')).toBe('true');
		expect(toggle.querySelector('svg.lucide-panel-left-close')).toBeTruthy();
		expect(toggle.textContent).toContain('Collapse');
		const profileName = within(sidebar).getByText('Ada Lovelace');
		expect(
			toggle.compareDocumentPosition(profileName) & Node.DOCUMENT_POSITION_FOLLOWING
		).toBeTruthy();
		await fireEvent.click(toggle);
		expect(sidebar.className).toContain('w-[var(--sida-nav-collapsed)]');
		const collapsedToggle = within(sidebar).getByRole('button', { name: 'Expand navigation' });
		expect(collapsedToggle.getAttribute('aria-expanded')).toBe('false');
		expect(collapsedToggle.querySelector('svg.lucide-panel-left-open')).toBeTruthy();
		expect(collapsedToggle.querySelector('svg.lucide-panel-left-close')).toBeNull();
		expect(collapsedToggle.textContent?.trim()).toBe('');
		expect(within(sidebar).queryByText('Ada Lovelace')).toBeNull();
		expect(container.querySelector('a[href="/"]')?.getAttribute('aria-label')).toBe('Overview');
		await fireEvent.focusIn(collapsedToggle);
		await waitFor(() => expect(screen.getByRole('tooltip').textContent).toContain('Expand navigation'));
		await fireEvent.focusOut(collapsedToggle);
		await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
		await fireEvent.click(collapsedToggle);
		expect(sidebar.className).toContain('w-[var(--sida-nav-expanded)]');
		expect(
			within(sidebar).getByRole('button', { name: 'Collapse navigation' }).getAttribute('aria-expanded')
		).toBe('true');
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
		await fireEvent.click(screen.getByRole('button', { name: 'Open aside' }));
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

	it('shows collapsed item label tooltips on hover and focus in a body portal', async () => {
		const { container } = render(SideNav, { props: { items, active: '/', collapsed: true } });
		const overview = container.querySelector('a[href="/"]') as HTMLElement;
		const projects = container.querySelector('a[href="/projects"]') as HTMLElement;
		const workspace = container.querySelector('button[aria-label="Workspace"]') as HTMLElement;
		expect(overview.getAttribute('aria-label')).toBe('Overview');
		expect(projects.getAttribute('aria-label')).toBe('Projects');
		expect(workspace).toBeTruthy();
		for (const control of [overview, projects, workspace]) {
			expect(control.parentElement?.className).toContain('w-full');
		}

		const overviewWrap = overview.parentElement as HTMLElement;
		await fireEvent.mouseEnter(overviewWrap);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		let tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.textContent).toContain('Overview');
		expect(tip.className).toContain('fixed');
		expect(tip.parentElement).toBe(document.body);
		await fireEvent.mouseLeave(overviewWrap);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull(), {
			timeout: 500
		});

		await fireEvent.focusIn(workspace);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.textContent).toContain('Workspace');
		expect(tip.parentElement).toBe(document.body);
		await fireEvent.focusOut(workspace);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeNull());
	});

	it('does not wrap expanded SideNav items in tooltips', async () => {
		const { container } = render(SideNav, { props: { items, active: '/' } });
		const overview = container.querySelector('a[href="/"]') as HTMLElement;
		expect(overview.parentElement?.tagName).toBe('NAV');
		await fireEvent.mouseEnter(overview);
		await new Promise((resolve) => setTimeout(resolve, 200));
		expect(container.querySelector('[role="tooltip"]')).toBeNull();
		expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
	});

	it('supports a per-item tooltip override on collapsed items', async () => {
		const customItems = [
			{ href: '/reports', label: 'Reports', tooltip: 'Open reports' }
		];
		const { container } = render(SideNav, {
			props: { items: customItems, active: '/reports', collapsed: true }
		});
		const reports = container.querySelector('a[href="/reports"]') as HTMLElement;
		const wrap = reports.parentElement as HTMLElement;
		await fireEvent.mouseEnter(wrap);
		await waitFor(() => expect(document.body.querySelector('[role="tooltip"]')).toBeTruthy());
		const tip = document.body.querySelector('[role="tooltip"]') as HTMLElement;
		expect(tip.textContent).toContain('Open reports');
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
