import type { Component } from 'svelte';

/** Lazy demo wrapper modules — only the wrapper for the current slug is loaded.
 *  Absolute root-relative glob into src/ so Vite bundles them as app modules. */
const demoModules = import.meta.glob('/src/routes/docs/demos/*.svelte');
const demoRawModules = import.meta.glob('/src/routes/docs/demos/*.svelte', {
	query: '?raw',
	import: 'default'
});

/** Resolve a demo wrapper by id (dynamic import of just that wrapper). */
export async function getDemo(id: string): Promise<Component | undefined> {
	const loader = demoModules[`/src/routes/docs/demos/${id}.svelte`];
	if (!loader) return undefined;
	const mod = (await loader()) as { default: Component };
	return mod.default;
}

/**
 * Demo configuration, data-only — no component imports here.
 * `wrapperId` references a docs/demos/*.svelte composition demo;
 * `demoProps` renders the raw component itself with these props;
 * `note` renders an explanatory line instead of a live preview.
 */
export const demos: Record<string, { wrapperId?: string; demoProps?: Record<string, unknown>; note?: string }> = {
	Button: { wrapperId: 'ButtonDemo' },
	IconButton: { wrapperId: 'IconButtonDemo' },
	HotAction: { wrapperId: 'HotActionDemo' },
	Pill: { wrapperId: 'PillDemo' },
	Status: { wrapperId: 'StatusDemo' },
	Checkbox: { wrapperId: 'CheckboxDemo' },
	Toggle: { wrapperId: 'ToggleDemo' },
	Avatar: { wrapperId: 'AvatarDemo' },
	Chip: { wrapperId: 'ChipDemo' },
	NavItem: { wrapperId: 'NavItemDemo' },
	Tooltip: { wrapperId: 'TooltipDemo' },
	Hyperlink: { wrapperId: 'HyperlinkDemo' },

	Tabs: { demoProps: { items: [{ id: 'tab1', label: 'Overview' }, { id: 'tab2', label: 'Details' }, { id: 'tab3', label: 'Settings' }], value: 'tab1', label: 'Example tabs' } },
	EmptyState: { demoProps: { title: 'No results found', description: 'Try adjusting your search criteria.', variant: 'standard' } },
	SearchField: { demoProps: { placeholder: 'Search components…' } },
	Radio: { demoProps: { label: 'Choose plan', options: [{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }, { value: 'enterprise', label: 'Enterprise' }], value: 'pro' } },
	SegmentedControl: { demoProps: { options: [{ id: 'list', label: 'List' }, { id: 'grid', label: 'Grid' }, { id: 'board', label: 'Board' }], value: 'list' } },
	Slider: { demoProps: { label: 'Volume', value: 65, unit: '%' } },
	TextArea: { demoProps: { label: 'Message', placeholder: 'Type your message…', rows: 3 } },
	Select: { demoProps: { label: 'Country', options: [{ value: 'ng', label: 'Nigeria' }, { value: 'ke', label: 'Kenya' }, { value: 'gh', label: 'Ghana' }] } },
	FloatingInput: { demoProps: { label: 'Email address', placeholder: 'you@example.com' } },
	Breadcrumb: { demoProps: { trail: [{ label: 'Home' }, { label: 'Components' }, { label: 'Breadcrumb', current: true }] } },
	KeyValue: { demoProps: { rows: [{ label: 'Name', value: 'Ada Lovelace' }, { label: 'Email', value: 'ada@example.com' }, { label: 'Role', value: 'Engineer' }] } },
	EntityRow: { demoProps: { name: 'Ada Lovelace', meta: 'ada@example.com' } },
	LoadingState: { demoProps: {} },
	Skeleton: { demoProps: { variant: 'text', lines: 3 } },
	Progress: { demoProps: { value: 65, label: 'Uploading records…', description: 'Processing 42 of 100 records', showValue: true } },
	StepIndicator: { demoProps: { steps: [{ label: 'Details' }, { label: 'Review' }, { label: 'Submit' }], current: 1 } },
	InlineError: { demoProps: { title: 'Something went wrong', description: 'Please try again.', actionLabel: 'Retry' } },
	NotFound: { demoProps: { description: "The page you're looking for doesn't exist.", actionLabel: 'Go home' } },
	PageError: { demoProps: { description: 'An unexpected error occurred.', primaryLabel: 'Try again', secondaryLabel: 'Go home' } },
	Card: { wrapperId: 'CardDemo' },
	Accordion: { demoProps: { items: [{ heading: 'What is SIDA?', body: ['SIDA is the YOUreka design system.'] }, { heading: 'How do I use it?', body: ['Import components from $lib/sida/components.'] }] } },
	Pagination: { demoProps: { total: 100, perPage: 10, page: 1 } },
	Table: { demoProps: { columns: [{ id: 'name', label: 'Name' }, { id: 'role', label: 'Role' }], rows: [{ name: 'Ada Lovelace', role: 'Engineer' }, { name: 'Alan Turing', role: 'Scientist' }], getRowId: (row: Record<string, unknown>) => String(row.name), selectable: true, getRowLabel: (row: Record<string, unknown>) => String(row.name) } },
	ReviewSummary: { demoProps: { title: 'Review your details', fields: [{ label: 'Name', value: 'Ada Lovelace' }, { label: 'Email', value: 'ada@example.com' }] } },
	CommandComposer: { demoProps: { placeholder: 'Type a command…' } },
	InfoNETCard: { demoProps: { kind: 'news', headline: 'System update', summary: 'New features available.', timestamp: '2h ago' } },
	ContextControl: { demoProps: { label: 'UniCal', extra: 'Main Campus' } },
	BackNavigation: { demoProps: { parent: 'Components', onclick: () => {} } },
	Timer: { wrapperId: 'TimerDemo' },
	AvatarGroup: { demoProps: { members: [{ name: 'Ada Lovelace' }, { name: 'Alan Turing' }, { name: 'Grace Hopper' }, { name: 'Linus Torvalds' }], max: 3 } },
	YrkaWorking: { demoProps: { class: 'h-32 w-auto' } },

	Dialog: { wrapperId: 'DialogDemo' },
	ImageEditor: { wrapperId: 'ImageEditorDemo' },
	Carousel: { wrapperId: 'CarouselDemo' },
	Marquee: { wrapperId: 'MarqueeDemo' },
	ConfirmDialog: { wrapperId: 'ConfirmDialogDemo' },
	Drawer: { wrapperId: 'DrawerDemo' },
	Menu: { demoProps: { items: [{ id: 'edit', label: 'Edit' }, { id: 'duplicate', label: 'Duplicate' }, { separator: true }, { id: 'delete', label: 'Delete', danger: true }], triggerLabel: 'Actions' } },
	Toast: { wrapperId: 'ToastDemo' },
	List: { wrapperId: 'ListDemo' },
	CelebrationBurst: { wrapperId: 'CelebrationBurstDemo' },
	DisintegrationEffect: { wrapperId: 'DisintegrationEffectDemo' }
};

function formatDemoValue(value: unknown, indent = ''): string {
	if (value === null) return 'null';
	if (typeof value === 'string') return JSON.stringify(value);
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	if (typeof value === 'function') return '() => {}';
	if (Array.isArray(value)) {
		if (value.length === 0) return '[]';
		const next = indent + '\t';
		return `[\n${value.map((item) => `${next}${formatDemoValue(item, next)},`).join('\n')}\n${indent}]`;
	}
	if (typeof value === 'object') {
		const entries = Object.entries(value as Record<string, unknown>);
		if (entries.length === 0) return '{}';
		const next = indent + '\t';
		const body = entries
			.map(([key, item]) => {
				const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
				return `${next}${name}: ${formatDemoValue(item, next)},`;
			})
			.join('\n');
		return `{\n${body}\n${indent}}`;
	}
	return 'undefined';
}

/** Build a copyable Svelte usage snippet for prop-driven registry demos. */
export function demoUsageSource(slug: string, props?: Record<string, unknown>): string {
	const entries = props ? Object.entries(props) : [];
	const lines = [`import { ${slug} } from 'sida-design-system';`, ''];
	if (entries.length === 0) {
		lines.push(`<${slug} />`);
		return lines.join('\n');
	}
	lines.push(`<${slug}`);
	for (const [key, value] of entries) {
		const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
		lines.push(`\t${name}={${formatDemoValue(value, '\t')}}`);
	}
	lines.push('/>');
	return lines.join('\n');
}

/** Resolve the source shown by the Code view for a component demo. */
export async function getDemoSource(slug: string): Promise<string | undefined> {
	const cfg = demos[slug];
	if (!cfg) return undefined;
	if (cfg.wrapperId) {
		const loader = demoRawModules[`/src/routes/docs/demos/${cfg.wrapperId}.svelte`];
		if (loader) return (await loader()) as string;
	}
	if (cfg.demoProps !== undefined) return demoUsageSource(slug, cfg.demoProps);
	return undefined;
}
