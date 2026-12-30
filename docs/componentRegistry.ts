import type { Component } from 'svelte';
import { componentProps } from './componentProps.generated';

export interface PropMeta {
	name: string;
	type: string;
	required: boolean;
	default?: string;
	description: string;
	bindable?: boolean;
}

export interface ComponentDoc {
	id: string;
	name: string;
	tagline: string;
	category: string;
	importPath: string;
	description: string;
	useWhen: string[];
	avoidWhen: string[];
	props: PropMeta[];
	videoUrl?: string;
	/** 'lab' = derived from an approved Lab candidate; 'organic' = pre-Lab
	 *  primitive approved as-is, NOT Lab-derived */
	origin?: 'lab' | 'organic';
}

export interface Category {
	id: string;
	label: string;
	icon: string;
	order: number;
}

export const categories: Category[] = [
	{ id: 'buttons', label: 'Buttons & Actions', icon: 'MousePointer', order: 0 },
	{ id: 'forms', label: 'Forms & Inputs', icon: 'FormInput', order: 1 },
	{ id: 'selection', label: 'Selection & Toggle', icon: 'ToggleLeft', order: 2 },
	{ id: 'data', label: 'Data Display', icon: 'Table2', order: 3 },
	{ id: 'navigation', label: 'Navigation', icon: 'Navigation', order: 4 },
	{ id: 'overlays', label: 'Overlays & Dialogs', icon: 'Layers', order: 5 },
	{ id: 'feedback', label: 'Feedback & Status', icon: 'Bell', order: 6 },
	{ id: 'layout', label: 'Layout & Structure', icon: 'LayoutGrid', order: 7 },
	{ id: 'identity', label: 'Identity & Avatars', icon: 'Users', order: 8 },
	{ id: 'motion', label: 'Motion & Effects', icon: 'Sparkles', order: 9 },
	{ id: 'data-entry', label: 'Data Entry', icon: 'PenLine', order: 10 },
	{ id: 'surfaces', label: 'Surfaces & Cards', icon: 'SquareStack', order: 11 },
];

type MetaEntry = Omit<ComponentDoc, 'id' | 'importPath'>;

function m(name: string, tagline: string, category: string, description: string, useWhen: string[], avoidWhen: string[], props: PropMeta[], extra?: Partial<MetaEntry>): MetaEntry {
	return { name, tagline, category, description, useWhen, avoidWhen, props, ...extra };
}

const meta: Record<string, MetaEntry> = {};

meta['Accordion'] = m('Accordion', 'Stacked sections that open one at a time.', 'surfaces',
	'A vertical stack of headers that expand to reveal content: FAQs, help pages, grouped settings. One section open at a time keeps pages calm.',
	['FAQ lists and help content', 'Settings grouped into collapsible sections'],
	['A single section - just show the content directly'],
	[{ name: 'items', type: 'ContentSection[]', required: true, description: 'The sections: { heading, body } each' }],
	{ origin: 'organic' });

meta['Avatar'] = m('Avatar', 'A person in a circle: photo or initials.', 'identity',
	'Shows a profile photo, or initials when there is no photo. Four sizes, circle or square. Never renders empty. An optional presence dot marks online, away, busy, or offline status with a canvas-coloured 2px separation ring.',
	['Profile pictures anywhere', 'Who-did-it indicators in lists and nav', 'Presence indicators in people lists and chat'],
	['Several people together - use AvatarGroup'],
	[{ name: 'profile', type: '{ name: string; avatar?: string | null }', required: true, description: 'The person: name plus optional photo URL' },
	{ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'How big: extra-small to large' },
	{ name: 'shape', type: "'circle' | 'square'", required: false, default: "'circle'", description: 'Circle or rounded square' },
	{ name: 'status', type: "'online' | 'away' | 'busy' | 'offline' | null", required: false, default: 'null', description: 'Presence dot at the avatar bottom-right; omit or null for no badge' },
	{ name: 'statusLabel', type: 'string', required: false, description: 'Visually hidden status text for screen readers; defaults to the status name' }],
	{ origin: 'lab' });

meta['AvatarGroup'] = m('AvatarGroup', 'Overlapping faces with a "+N" overflow.', 'identity',
	'Several Avatars in an overlapping row. Past the limit, the rest fold into a "+N" count.',
	['Showing a group at a glance', 'Who has access or is involved'],
	['One person - use Avatar'],
	[{ name: 'members', type: 'AvatarMember[]', required: false, default: '[]', description: 'The people: { name, avatar? } each' },
	{ name: 'max', type: 'number', required: false, default: '3', description: 'Faces shown before folding into +N' },
	{ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'How big each face is' }],
	{ origin: 'lab' });

meta['BackNavigation'] = m('BackNavigation', 'A back button that names where it goes.', 'navigation',
	'A back arrow paired with the parent page name, so users know their destination before tapping.',
	['Going back from a detail view to a list'],
	['Jumping to a specific ancestor - use Breadcrumb'],
	[{ name: 'parent', type: 'string | null', required: false, description: 'The parent page name (empty means contextual back)' },
	{ name: 'label', type: 'string', required: false, default: "'Back'", description: 'The button label' },
	{ name: 'onclick', type: '() => void', required: true, description: 'Runs when tapped' },
	{ name: 'flush', type: 'boolean', required: false, default: 'false', description: 'Omits the baked bottom margin when true' }],
	{ origin: 'lab' });

meta['Breadcrumb'] = m('Breadcrumb', 'You-are-here trail with tappable ancestors.', 'navigation',
	'A trail of page names with separators, e.g. Home / Wallet / Receipt. The current page is marked for screen readers via aria-current.',
	['Showing where a deep page sits', 'Letting users jump to any ancestor'],
	['Flat pages with no hierarchy'],
	[{ name: 'trail', type: 'Crumb[]', required: false, default: '[]', description: 'The crumbs: { label, current? }' },
	{ name: 'onNavigate', type: '(index: number) => void', required: false, description: 'Runs with the tapped crumb index' }],
	{ origin: 'lab' });

meta['Button'] = m('Button', 'The button. Use it for actions and navigation.', 'buttons',
	'One component for every button in your product. Pick one of five looks (primary, secondary, ghost, danger, subtle) and three sizes. Add an icon before or after the label. Show a spinner while something loads. Pass href and it renders as a link instead — same styling, correct semantics.',
	['Submitting, saving, or deleting something', 'Going somewhere (with href)', 'Opening a dialog or drawer'],
	['Editing text in place - use SegmentedControl or Toggle', 'Switching between peer tabs - use Tabs'],
	[{ name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'danger' | 'subtle'", required: false, default: "'primary'", description: 'Which look: primary, secondary, ghost, danger, or subtle' },
	{ name: 'size', type: "'small' | 'medium' | 'large'", required: false, default: "'medium'", description: 'How big: small, medium, or large' },
	{ name: 'block', type: 'boolean', required: false, default: 'false', description: 'Stretches to fill its container' },
	{ name: 'loading', type: 'boolean', required: false, default: 'false', description: 'Shows a spinner and blocks clicks while busy' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the button' },
	{ name: 'href', type: 'string', required: false, default: "''", description: 'Set this to make it a link (same styling)' },
	{ name: 'type', type: "'button' | 'submit' | 'reset'", required: false, default: "'button'", description: 'The HTML button type' },
	{ name: 'startIcon', type: 'Snippet', required: false, description: 'Icon before the label' },
	{ name: 'endIcon', type: 'Snippet', required: false, description: 'Icon after the label' },
	{ name: 'children', type: 'Snippet', required: false, description: 'The label text' }],
	{ origin: 'lab' });

meta['Card'] = m('Card', 'A content card: image, title, text, action.', 'surfaces',
	'A bordered surface for one content item: optional image, small eyebrow line, title, description, and one action button. Stacks vertically, lies flat side-by-side on wider frames.',
	['Content grids and lists', 'News, notices, and product cards'],
	['Simple one-line rows - use EntityRow'],
	[{ name: 'variant', type: "'vertical' | 'horizontal'", required: false, default: "'vertical'", description: 'Stacked or side-by-side' },
	{ name: 'image', type: 'string', required: false, description: 'The image URL' },
	{ name: 'title', type: 'string', required: false, description: 'The card title' },
	{ name: 'description', type: 'string', required: false, description: 'The card text' },
	{ name: 'eyebrow', type: 'string', required: false, description: 'Small text above the title' },
	{ name: 'actionLabel', type: 'string', required: false, description: 'The action button label' },
	{ name: 'onAction', type: '() => void', required: false, description: 'Runs when the action is pressed' }],
	{ origin: 'lab' });

meta['Carousel'] = m('Carousel', 'Rotating peer visuals with top progress bars', 'motion',
	'Carousel rotates three to six peer visuals with autoplay, drag/swipe, keyboard navigation and a segmented progress-bar row across the top of the frame. Derived from Lab candidate CAR-01. Position reads from the bars — thumbnail previews are intentionally not supported.',
	['Featured stories and curated image sets', 'Onboarding highlights', 'Hero-adjacent rotating visuals'],
	['Critical content that must all be visible at once - lay it out statically', 'Single-image display - use a static frame'],
	[{ name: 'slides', type: 'CarouselSlide[]', required: true, description: 'Peer visuals to rotate ({ id })' },
	{ name: 'intervalMs', type: 'number', required: false, default: '7000', description: 'Autoplay interval in milliseconds' },
	{ name: 'aspect', type: 'string', required: false, default: "'aspect-[16/10]'", description: 'Frame shape' },
	{ name: 'ariaLabel', type: 'string', required: false, default: "'Carousel'", description: 'Accessible name for the carousel region' },
	{ name: 'index', type: 'number', required: false, default: '0', description: 'Current slide (bindable)' },
	{ name: 'children', type: 'Snippet<[slide, index]>', required: true, description: 'Slide content; the frame positions it absolutely' },
	{ name: 'class', type: 'string', required: false, default: "''", description: 'Extra classes on the wrapper' }],
	{ origin: 'lab' });

meta['CelebrationBurst'] = m('CelebrationBurst', 'Confetti for a moment worth celebrating.', 'motion',
	'A burst of particles for milestones and wins — around a target element or from the centre of the viewport when no target is set. One-shot, self-cleaning, and still for reduced-motion users.',
	['Milestone moments', 'Celebrating a completed win'],
	['Routine feedback - use Toast', 'Anything that must work with motion off - it goes still'],
	[{ name: 'target', type: 'HTMLElement | null', required: false, description: 'Element to celebrate around; null fires a viewport-centered burst with no highlight' },
	{ name: 'trigger', type: 'boolean', required: false, description: 'Set true to fire the burst' },
	{ name: 'duration', type: 'number', required: false, default: '2000', description: 'How long it lasts (ms)' },
	{ name: 'particleCount', type: "'subtle' | 'medium' | 'strong'", required: false, default: "'medium'", description: 'How many particles' },
	{ name: 'onComplete', type: '() => void', required: false, description: 'Runs when the burst finishes' }],
	{ origin: 'lab' });

meta['Checkbox'] = m('Checkbox', 'A checkbox: on or off.', 'selection',
	'A standard checkbox with a visible label (plain text or a rich children snippet), optional helper/error text, and two sizes. Omit the label and children, and pass aria-label or aria-labelledby, for a bare box in row selection. Indeterminate renders the mixed minus mark.',
	['Turning a single setting on or off', 'Picking several items from a list', 'Row selection with an aria-label (bare mode)'],
	['Picking exactly one option from a set - use Radio'],
	[{ name: 'label', type: 'string', required: false, default: "''", description: 'The label beside the box; optional when children supplies rich label content or when aria-label/aria-labelledby names a bare control' },
	{ name: 'children', type: 'Snippet', required: false, description: 'Rich label content (links and inline markup); takes precedence over label. Link/button clicks do not toggle the box.' },
	{ name: 'checked', type: 'boolean', required: false, description: 'Whether it is checked (two-way)' },
	{ name: 'indeterminate', type: 'boolean', required: false, default: 'false', description: 'Render the box in the indeterminate (mixed) state; exposed as indeterminate + aria-checked="mixed"' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the checkbox' },
	{ name: 'required', type: 'boolean', required: false, default: 'false', description: 'Marks the checkbox as required' },
	{ name: 'helper', type: 'string', required: false, default: "''", description: 'Helper text below the label' },
	{ name: 'error', type: 'string', required: false, default: "''", description: 'Validation error shown below the label and marks the input invalid' },
	{ name: 'onchange', type: '(checked: boolean) => void', required: false, description: 'Runs when the checked state changes' },
	{ name: 'size', type: "'sm' | 'md'", required: false, default: "'md'", description: 'How big: small or medium' }],
	{ origin: 'lab' });

meta['Chip'] = m('Chip', 'A small tag or filter pill.', 'selection',
	'A small label for tags, categories, or active filters. Can be toggled on and off, and can carry a remove button.',
	['Showing tags or categories', 'Filter chips the user can toggle'],
	['Showing a status - use Pill', 'Triggering an action - use Button'],
	[{ name: 'label', type: 'string', required: true, description: 'The text inside' },
	{ name: 'variant', type: "'tag' | 'chip'", required: false, default: "'tag'", description: 'Tag look or chip look' },
	{ name: 'selected', type: 'boolean', required: false, default: 'false', description: 'Whether it looks toggled on' },
	{ name: 'removable', type: 'boolean', required: false, default: 'false', description: 'Shows a small remove button' },
	{ name: 'onremove', type: '() => void', required: false, description: 'Runs when the remove button is pressed' }],
	{ origin: 'lab' });

meta['CommandComposer'] = m('CommandComposer', 'The chat-style message box with send.', 'data-entry',
	'A multi-line input that looks and acts like a chat composer: greyed-out hint, attachment button, Enter to send.',
	['Chat and command-style input', 'Multi-line text with instant send'],
	['Plain form fields - use FloatingInput or TextArea'],
	[{ name: 'placeholder', type: 'string', required: false, default: "'Type a message...'", description: 'Greyed-out hint text' },
	{ name: 'value', type: 'string', required: false, default: "''", description: 'The text (two-way)' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the box' },
	{ name: 'submitting', type: 'boolean', required: false, default: 'false', description: 'Shows a sending state' },
	{ name: 'onsubmit', type: '(value: string) => void', required: false, description: 'Runs with the text on send' }],
	{ origin: 'organic' });

meta['ConfirmDialog'] = m('ConfirmDialog', 'A ready-made "are you sure?" dialog.', 'overlays',
	'A Dialog pre-built for confirmations: title, description, warning note, and a confirm button that stays locked until the user types the confirm word.',
	['Confirming destructive actions', 'Any moment the user must type to prove intent'],
	['Custom dialog content - use Dialog directly'],
	[{ name: 'open', type: 'boolean', required: false, default: 'false', description: 'Whether it is visible (two-way)' },
	{ name: 'title', type: 'string', required: false, default: "'Delete record'", description: 'The dialog title' },
	{ name: 'description', type: 'string', required: false, description: 'What is about to happen' },
	{ name: 'dangerNote', type: 'string', required: false, description: 'The irreversible-consequences warning' },
	{ name: 'confirmWord', type: 'string', required: false, default: "'DELETE'", description: 'The word the user must type to unlock confirm' },
	{ name: 'confirmLabel', type: 'string', required: false, default: "'Delete permanently'", description: 'The confirm button label' },
	{ name: 'cancelLabel', type: 'string', required: false, default: "'Cancel'", description: 'The cancel button label' },
	{ name: 'onConfirm', type: '() => void', required: false, description: 'Runs when confirmed' },
	{ name: 'onCancel', type: '() => void', required: false, description: 'Runs when cancelled' },
	{ name: 'footerAlign', type: "'end' | 'center'", required: false, default: "'end'", description: 'Footer button alignment on wide screens: end or center' }],
	{ origin: 'lab' });

meta['ContextControl'] = m('ContextControl', 'A compact switcher for the active context.', 'navigation',
	'One small button showing a label with an optional icon and chevron. Opens switching between things like schools, accounts, or locations.',
	['Switching between contexts (schools, accounts, locations)'],
	['Full page navigation - use NavItem', 'Form input - use Select'],
	[{ name: 'label', type: 'string', required: true, description: 'The current context name' },
	{ name: 'extra', type: 'string', required: false, description: 'Smaller secondary text' },
	{ name: 'icon', type: 'Snippet', required: false, description: 'Icon before the label' },
	{ name: 'onclick', type: '() => void', required: false, description: 'Runs when tapped' }],
	{ origin: 'organic' });

meta['Dialog'] = m('Dialog', 'A modal box for focused tasks.', 'overlays',
	'A centered overlay with a title, a scrollable body, and an optional button footer. Traps keyboard focus inside and closes on Escape. Bottom sheet on phones.',
	['Collecting input that needs full attention', 'Confirming destructive actions'],
	['Side content next to the main view - use Drawer', 'A plain confirmation - use ConfirmDialog'],
	[{ name: 'open', type: 'boolean', required: true, description: 'Whether it is visible (two-way)' },
	{ name: 'title', type: 'string', required: true, description: 'The dialog title' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The body content' },
	{ name: 'actions', type: 'Snippet', required: false, description: 'The footer button slot' },
	{ name: 'onclose', type: '() => void', required: false, description: 'Runs when the dialog asks to close' },
	{ name: 'width', type: "'sm' | 'md' | 'lg' | 'full'", required: false, default: "'md'", description: 'How wide: small, medium, large, or full' }],
	{ origin: 'lab' });

meta['DisintegrationEffect'] = m('DisintegrationEffect', 'An item dissolving into particles on delete.', 'motion',
	'Wraps content and dissolves it into particles when triggered — the visual half of "delete means confirm + disintegrate". Still for reduced-motion users.',
	['Delete animations in surviving lists', 'One dramatic exit per flow, never every transition'],
	['Every transition - keep it rare, for special moments only'],
	[{ name: 'trigger', type: 'boolean', required: false, description: 'Set true to dissolve' },
	{ name: 'duration', type: 'number', required: false, default: '1000', description: 'How long it lasts (ms)' },
	{ name: 'particleCount', type: "'subtle' | 'medium' | 'strong'", required: false, default: "'medium'", description: 'How many particles' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The content that dissolves' }],
	{ origin: 'lab' });

meta['Drawer'] = m('Drawer', 'A panel that slides in from the edge.', 'overlays',
	'A panel sliding in from the left, right, or bottom, with a title, a close button, and a dimmed backdrop. Bottom sheet on phones.',
	['Extra content beside the main view', 'Mobile navigation menus'],
	['Blocking must-answer moments - use Dialog'],
	[{ name: 'open', type: 'boolean', required: true, description: 'Whether it is visible (two-way)' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The body content' },
	{ name: 'title', type: 'string', required: false, default: "''", description: 'The drawer title' },
	{ name: 'onclose', type: '() => void', required: false, description: 'Runs when it asks to close' },
	{ name: 'position', type: "'left' | 'right' | 'bottom'", required: false, default: "'left'", description: 'Which edge it slides from' },
	{ name: 'width', type: "'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'How wide: small, medium, or large' }],
	{ origin: 'lab' });

meta['EmptyState'] = m('EmptyState', 'A friendly placeholder for "nothing here yet".', 'feedback',
	'A centered message for empty screens: title, explanation, and one action that fixes it. Comes in standard, compact, and search flavors.',
	['No data yet', 'No search results', 'A feature with nothing to show'],
	['Something loading - use Skeleton or LoadingState', 'Something broken - use InlineError'],
	[{ name: 'title', type: 'string', required: false, default: "''", description: 'The heading' },
	{ name: 'description', type: 'string', required: false, default: "''", description: 'The explanation' },
	{ name: 'icon', type: 'Snippet', required: false, description: 'Custom icon (a sensible default otherwise)' },
	{ name: 'action', type: 'Snippet', required: false, description: 'Custom action (overrides the button below)' },
	{ name: 'variant', type: "'standard' | 'compact' | 'search'", required: false, default: "'standard'", description: 'Which layout: standard, compact, or search' },
	{ name: 'query', type: 'string', required: false, default: "''", description: 'The search text (search flavor echoes it)' },
	{ name: 'actionLabel', type: 'string', required: false, default: "''", description: 'The action button label' },
	{ name: 'onAction', type: '() => void', required: false, description: 'Runs when the action is pressed' }],
	{ origin: 'lab' });

meta['EntityRow'] = m('EntityRow', 'One row: avatar, name, and an action.', 'data',
	'A single horizontal row for one thing with a face: avatar on the left, name and secondary text in the middle, optional action on the right.',
	['One entry in a people or item list', 'Rows that need an avatar plus an action'],
	['Multi-line content - use Card', 'Grids of numbers - use Table'],
	[{ name: 'name', type: 'string', required: true, description: 'The row title' },
	{ name: 'meta', type: 'string', required: false, description: 'Smaller secondary text' },
	{ name: 'avatar', type: 'Snippet', required: false, description: 'Leading avatar or icon' },
	{ name: 'action', type: 'Snippet', required: false, description: 'Trailing action slot' }],
	{ origin: 'lab' });

meta['FloatingInput'] = m('FloatingInput', 'A text field whose label floats up on focus.', 'forms',
	'A single-line text input. The label sits inside the field and floats above it when you focus or type. Pick the emphasis that fits the density.',
	['Dense forms where vertical space matters', 'Inline editing surfaces'],
	['Multi-line input - use TextArea'],
	[{ name: 'label', type: 'string', required: true, description: 'The floating label text' },
	{ name: 'value', type: 'string | number | null', required: false, description: 'The field value (two-way). Widened to accept number — string consumers are unchanged.' },
	{ name: 'numeric', type: 'boolean', required: false, default: 'false', description: 'Treat the value as a number: uses a number input and empty input becomes null, never 0' },
	{ name: 'step', type: 'string', required: false, description: 'HTML step attribute for number and date inputs' },
	{ name: 'autocomplete', type: 'string', required: false, description: 'HTML autocomplete hint for the inner input' },
	{ name: 'name', type: 'string', required: false, description: 'HTML name attribute for the inner input' },
	{ name: 'emphasis', type: "'restrained' | 'strong'", required: false, default: "'restrained'", description: 'How much visual weight it carries' },
	{ name: 'error', type: 'string', required: false, default: "''", description: 'Error message (empty means valid)' },
	{ name: 'hint', type: 'string', required: false, description: 'Short explainer in an Info tooltip above the field' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the field' }],
	{ origin: 'lab' });

meta['HeroStage'] = m('HeroStage', 'The responsive landing-hero composition.', 'layout',
	'Full-bleed media with overlaid copy below lg, framed two-column at lg. Accepted as-is in the 2026-09-26 landing consolidation (hero work split reviewably; no Lab candidate covers hero composition), so organic — not a Lab derivation.',
	['Landing hero sections'],
	['Product shell surfaces - use Shell'],
	[{ name: 'media', type: 'Snippet', required: true, description: 'The hero media layer' },
	{ name: 'copy', type: 'Snippet', required: true, description: 'The hero copy layer' },
	{ name: 'copyPosition', type: "'center' | 'lower'", required: false, default: "'center'", description: 'Vertical anchor of the copy block' }],
	{ origin: 'organic' });

meta['HotAction'] = m('HotAction', 'The big action button for the Command Centre.', 'buttons',
	'A high-emphasis button for the single most important action on screen — sending a message or running a command. One per view.',
	['The one main action: send, submit, run'],
	['Step-by-step form buttons - use Button'],
	[{ name: 'label', type: 'string', required: true, description: 'The label text' },
	{ name: 'icon', type: 'Snippet', required: false, description: 'Icon shown beside the label' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the button' },
	{ name: 'size', type: "'sm' | 'md'", required: false, default: "'md'", description: 'How big: small or medium' }],
	{ origin: 'organic' });

meta['Hyperlink'] = m('Hyperlink', 'A text link that lives inside sentences.', 'navigation',
	'An inline link with consistent SIDA styling. Works for same-app routes and external URLs.',
	['Links inside paragraphs', 'Getting to related pages or outside resources'],
	['Things that do stuff - use Button', 'Nav rail items - use NavItem'],
	[{ name: 'href', type: 'string', required: true, description: 'Where it goes' },
	{ name: 'external', type: 'boolean', required: false, default: 'false', description: 'Opens in a new tab' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The link text' }],
	{ origin: 'organic' });

meta['IconButton'] = m('IconButton', 'A button that shows only an icon.', 'buttons',
	'A button with no visible text — just an icon. Because sighted users get no label, the label prop (read by screen readers) is required. Always set it.',
	['Toolbar and header actions', 'Close and dismiss buttons'],
	['The main action on screen - use Button so everyone can see what it does'],
	[{ name: 'label', type: 'string', required: true, description: 'The accessible label (required — there is no visible text)' },
	{ name: 'variant', type: "'default' | 'subtle' | 'danger' | 'accent'", required: false, default: "'default'", description: 'Which look' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the button' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The icon to show' }],
	{ origin: 'organic' });

meta['ImageEditor'] = m('ImageEditor', 'Crop and zoom a picked image before upload.', 'data-entry',
	'A dialog with canvas preview, zoom slider, and drag-to-pan: avatar (1:1), banner (3:1), or free presets. Confirm returns the cropped blob and object URL. Deferred Lab review — organic approval here is not a permanent waiver.',
	['Avatar and banner uploads', 'Any picked image that needs a crop before upload'],
	['Viewing images - just render an img element'],
	[{ name: 'source', type: 'string', required: true, description: 'Object URL of the picked file' },
	{ name: 'open', type: 'boolean', required: false, default: 'true', description: 'Visibility (two-way)' },
	{ name: 'preset', type: "'avatar' | 'banner' | 'free'", required: false, default: "'free'", description: 'Crop frame' },
	{ name: 'fileType', type: 'string', required: false, default: "'image/jpeg'", description: 'Original MIME (PNG stays PNG, else JPEG)' },
	{ name: 'title', type: 'string', required: false, default: "'Adjust image'", description: 'Dialog title override' },
	{ name: 'onconfirm', type: '(result) => void', required: true, description: 'Fired with { blob, url } on confirm' },
	{ name: 'oncancel', type: '() => void', required: false, description: 'Fired on cancel' }],
	{ origin: 'organic' });

meta['InfoNETCard'] = m('InfoNETCard', 'One card in the InfoNET feed.', 'data',
	'A single feed item: kind label, headline, summary, and time. Tracks read/unread, and can show a deadline cue in place of the timestamp.',
	['Items in the InfoNET feed and nothing else'],
	['Generic content cards - use Card'],
	[{ name: 'kind', type: "'news' | 'notice' | 'alert'", required: true, description: 'Which kind of item it is' },
	{ name: 'headline', type: 'string', required: true, description: 'The card headline' },
	{ name: 'timestamp', type: 'string', required: true, description: 'Time text (replaced by the deadline cue when set)' },
	{ name: 'summary', type: 'string', required: false, description: 'One-line preview text' },
	{ name: 'read', type: 'boolean', required: false, default: 'false', description: 'Whether it already looks read' },
	{ name: 'onaction', type: '() => void', required: false, description: 'Runs when the card action is pressed' }],
	{ origin: 'organic' });

meta['InfoNetEditor'] = m('InfoNetEditor', 'Create/edit form for one InfoNET item.', 'data',
	'Kind, headline, summary, MDX-lite body with toolbar, deadline, image upload with crop, live preview, delete with typed confirm. Props-driven: onSave/onDelete/onCancel/onViewInInfoNet carry navigation.',
	['The /admin/new and /admin/[id] routes'],
	['Customer surfaces - they read entries, never edit them'],
	[{ name: 'productId', type: 'string', required: true, description: 'Owning product slug' },
	{ name: 'entry', type: 'InfoNetEntry | null', required: false, default: 'null', description: 'Item under edit (null = create)' },
	{ name: 'onSave', type: '(id: string) => void', required: true, description: 'Fired after save with the entry id' },
	{ name: 'onDelete', type: '() => void', required: true, description: 'Fired after delete completes' },
	{ name: 'onCancel', type: '() => void', required: true, description: 'Fired for Back/Cancel' },
	{ name: 'onViewInInfoNet', type: '() => void', required: true, description: 'Fired for the toast View action' }],
	{ origin: 'organic' });

meta['InfoNetAdminList'] = m('InfoNetAdminList', 'Kind-tabbed list of InfoNET items with delete.', 'data',
	'All/news/notice/alert/event tabs, per-row stamps and deadline cues, inline edit/delete on desktop with a 3-dot menu on mobile, typed-DELETE confirm with disintegration. Props-driven: onBack/onCreate/onEdit carry navigation.',
	['The /admin route'],
	['Customer feed surfaces - use InfonetPage'],
	[{ name: 'productId', type: 'string', required: true, description: 'Owning product slug' },
	{ name: 'productName', type: 'string', required: true, description: 'Display name for the heading' },
	{ name: 'onBack', type: '() => void', required: true, description: 'Fired for the Back control' },
	{ name: 'onCreate', type: '() => void', required: true, description: 'Fired for every create affordance' },
	{ name: 'onEdit', type: '(id: string) => void', required: true, description: 'Fired with the entry id for every edit affordance' }],
	{ origin: 'organic' });

meta['InlineError'] = m('InlineError', 'An error message right where things broke.', 'feedback',
	'An error shown inline, in context: filled or outlined surface, optional retry-style action, dismissible.',
	['Errors the user can recover from', 'Failed requests with a retry'],
	['Whole-page failures - use PageError', 'Missing pages - use NotFound'],
	[{ name: 'title', type: 'string', required: false, default: "'Something went wrong'", description: 'The error heading' },
	{ name: 'description', type: 'string', required: false, default: "''", description: 'What happened, plainly' },
	{ name: 'actionLabel', type: 'string', required: false, default: "''", description: 'The action button label (often Retry)' },
	{ name: 'actionIcon', type: 'IconComponent | null', required: false, default: 'RefreshCw', description: 'Action button icon; null hides the icon' },
	{ name: 'surface', type: "'filled' | 'outlined'", required: false, default: "'filled'", description: 'Filled block or outlined box' },
	{ name: 'onAction', type: '() => void', required: false, description: 'Runs when the action is pressed' },
	{ name: 'onDismiss', type: '() => void', required: false, description: 'Runs when dismissed' }],
	{ origin: 'organic' });

meta['KeyValue'] = m('KeyValue', 'Label/value rows for detail screens.', 'data',
	'A vertical stack of label/value pairs for detail views. Values can use monospace type and carry a copy button.',
	['Structured details (IDs, amounts, dates)', 'Values the user may need to copy'],
	['Editable fields - use FloatingInput per field'],
	[{ name: 'rows', type: 'KeyValueRow[]', required: true, description: 'The rows: { label, value, mono?, copyable? }' }],
	{ origin: 'lab' });

meta['List'] = m('List', 'A scrollable list with selectable rows.', 'data',
	'A scrollable collection where you draw each row yourself. Supports single selection — one highlighted row at a time.',
	['Collections of items to scroll through', 'Sidebar-style lists with a selected row'],
	['Grids with columns - use Table'],
	[{ name: 'items', type: 'Record<string, unknown>[]', required: false, default: '[]', description: 'The row data' },
	{ name: 'getItemId', type: '(item) => string', required: true, description: 'Gives each row a stable id' },
	{ name: 'selectedId', type: 'string | null', required: false, description: 'The highlighted row id' },
	{ name: 'onSelect', type: '(item) => void', required: false, description: 'Runs when a row is picked' },
	{ name: 'row', type: 'Snippet<[item, active]>', required: false, description: 'Draws one row (gets the item + whether it is active)' }],
	{ origin: 'lab' });

meta['LoadingState'] = m('LoadingState', 'A spinner for whole pages and sections.', 'feedback',
	'A centered spinner with optional text, in three sizes. For waits with no meaningful layout to preview.',
	['Whole pages or sections loading', 'Waiting on data with nothing to preview'],
	['Previewable layouts - use Skeleton', 'Inline waits - use the Button loading state'],
	[{ name: 'label', type: 'string', required: false, default: "'Loading...'", description: 'The text beside the spinner' },
	{ name: 'size', type: "'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'Spinner size' }],
	{ origin: 'organic' });

meta['Marquee'] = m('Marquee', 'A slow ambient announcement ticker.', 'motion',
	'Supplementary text or custom content such as partner logos drifting on a seamless loop. Renders text items, or accepts a children snippet for images and rich marks. Pauses on hover, focus, or demand, and goes fully static for reduced-motion users. Approved from Lab candidate MARQ-01. Never for critical or tappable content.',
	['Headline strips and announcement tickers', 'Partner and customer logo strips', 'Quiet dividers between sections'],
	['Must-read content - it never sits still', 'Feedback states - use Toast or Status'],
	[{ name: 'items', type: 'string[]', required: false, default: '[]', description: 'Ticker items when no children snippet is supplied (supplementary only)' },
	{ name: 'children', type: 'Snippet', required: false, description: 'Custom content rendered once per track copy instead of text items (e.g. logo images)' },
	{ name: 'speed', type: "'slow' | 'standard' | 'fast'", required: false, default: "'standard'", description: 'Loop speed (48s / 28s / 14s)' },
	{ name: 'direction', type: "'left' | 'right'", required: false, default: "'left'", description: 'Which way it travels' },
	{ name: 'ariaLabel', type: 'string', required: false, default: "'Announcements'", description: 'The name announced to screen readers' },
	{ name: 'class', type: 'string', required: false, default: "''", description: 'Extra classes on the wrapper' }],
	{ origin: 'lab' });

meta['Menu'] = m('Menu', 'A dropdown list of actions behind one trigger.', 'overlays',
	'Actions hidden behind a trigger: an icon-only 3-dot overflow button or a labelled button. Auto-flips up when there is not enough viewport room below, scrolls internally at its max-height, and keeps full keyboard support (arrows, Home/End, Escape) and closes on outside click. Approved from Lab candidate OVL-03.',
	['Action menus (edit, delete, share)', 'Hiding 3+ actions behind a 3-dot button'],
	['Plain page navigation - use a NavItem list', 'Always-visible option sets - use Radio or SegmentedControl'],
	[{ name: 'items', type: 'MenuItem[]', required: true, description: 'The actions: { id, label?, icon?, danger?, disabled?, separator? }' },
	{ name: 'triggerLabel', type: 'string', required: false, default: "''", description: 'Button text (empty means icon-only overflow button)' },
	{ name: 'triggerIcon', type: 'IconComponent', required: false, default: 'Ellipsis', description: 'The trigger icon' },
	{ name: 'triggerVariant', type: "'default' | 'icon'", required: false, default: "'default'", description: 'Bordered button or round icon button' },
	{ name: 'direction', type: "'down' | 'up'", required: false, description: 'Explicit panel direction; omit to auto-flip from available viewport space' },
	{ name: 'maxHeight', type: 'number', required: false, default: '320', description: 'Maximum panel height in pixels before it scrolls internally' },
	{ name: 'menuLabel', type: 'string', required: false, default: "'Actions'", description: 'The name announced to screen readers' },
	{ name: 'onSelect', type: '(id: string) => void', required: false, description: 'Runs with the picked item id' },
	{ name: 'class', type: 'string', required: false, default: "''", description: 'Extra classes on the wrapper' }],
	{ origin: 'lab' });

meta['NavItem'] = m('NavItem', 'One row in the sidebar navigation.', 'navigation',
	'A single nav entry: icon, label, and an optional count badge. Handles active, disabled, and collapsed (icon-only) states. Pass children to render an expandable group with an indented child list.',
	['Sidebar and rail navigation rows', 'Product navigation lists', 'Expandable nav groups with child rows'],
	['Tabs across the top of a page - use Tabs', 'You-are-here trails - use Breadcrumb', 'Deep multi-level trees - prefer a single child level'],
	[{ name: 'label', type: 'string', required: true, description: 'The row label' },
	{ name: 'icon', type: 'Snippet', required: false, description: 'Icon before the label' },
	{ name: 'active', type: 'boolean', required: false, default: 'false', description: 'Whether it looks like the current page' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the row' },
	{ name: 'badge', type: 'string', required: false, default: "''", description: 'Count or label chip on the row' },
	{ name: 'collapsed', type: 'boolean', required: false, default: 'false', description: 'Icon-only mode for narrow rails' },
	{ name: 'children', type: 'Snippet', required: false, description: 'Child navigation rows, usually NavItems; makes the row an expandable group (prefer one nested level)' },
	{ name: 'expanded', type: 'boolean', required: false, default: 'false', description: 'Whether the child list is expanded (bindable; ignored when collapsed or when children is absent)' },
	{ name: 'onclick', type: '() => void', required: false, description: 'Runs when tapped' }],
	{ origin: 'organic' });

meta['NotFound'] = m('NotFound', 'The 404 page.', 'feedback',
	'A centered dead-end message with an optional way back. For routes and resources that are gone.',
	['Unknown routes', 'Deleted or moved resources'],
	['Loading hiccups - use LoadingState', 'Empty but valid pages - use EmptyState'],
	[{ name: 'title', type: 'string', required: false, default: "'Page not found'", description: 'The heading' },
	{ name: 'description', type: 'string', required: false, default: "''", description: 'The explanation' },
	{ name: 'actionLabel', type: 'string', required: false, default: "''", description: 'The action button label' },
	{ name: 'onAction', type: '() => void', required: false, description: 'Runs when the action is pressed' }],
	{ origin: 'lab' });

meta['PageError'] = m('PageError', 'A full-page failure with a way forward.', 'feedback',
	'A centered page for when everything failed: icon, explanation, and up to two actions (primary + secondary).',
	['Page-level failures', 'Screens where nothing loaded at all'],
	['Small inline failures - use InlineError', 'Missing pages - use NotFound'],
	[{ name: 'title', type: 'string', required: false, default: "'Something went wrong'", description: 'The heading' },
	{ name: 'description', type: 'string', required: false, default: "''", description: 'What happened, plainly' },
	{ name: 'primaryLabel', type: 'string', required: false, description: 'The main action label (usually Retry)' },
	{ name: 'secondaryLabel', type: 'string', required: false, description: 'The second action label (usually Go back)' },
	{ name: 'onPrimary', type: '() => void', required: false, description: 'Runs when the main action is pressed' },
	{ name: 'onSecondary', type: '() => void', required: false, description: 'Runs when the second action is pressed' }],
	{ origin: 'lab' });

meta['Pagination'] = m('Pagination', 'Page-by-page controls for long lists.', 'navigation',
	'Back/forward controls plus page numbers. The parent owns the data slicing — Pagination only reports which page was picked.',
	['Stepping through large lists page by page'],
	['Endless scrolling - not supported', 'Short lists that fit on one page'],
	[{ name: 'total', type: 'number', required: false, default: '0', description: 'How many items in total' },
	{ name: 'perPage', type: 'number', required: false, default: '10', description: 'How many items each page holds' },
	{ name: 'page', type: 'number', required: false, description: 'The current page (two-way)' }],
	{ origin: 'lab' });

// PILL-02 ("Semantic status pill") covers both Pill and Status: Pill is the
// shared pill primitive implementing the status treatment, and Status is the
// named status/label wrapper built directly on Pill. One shared Lab source,
// not two independent claims — both are lab-derived.
meta['Pill'] = m('Pill', 'A small colored badge: labels, counts, statuses.', 'feedback',
	'One badge component for labels, unread counts, and inline statuses. Six tones, four sizes, subtle or solid fills — and it centres its own contents, so text-plus-pill rows align by eye.',
	['Unread and notification counts', 'Status words next to text'],
	['Things that do stuff - use Button', 'Longer explanations - use Status or InlineError'],
	[{ name: 'tone', type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'information'", required: false, default: "'neutral'", description: 'Which color meaning' },
	{ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'How big: extra-small to large' },
	{ name: 'variant', type: "'subtle' | 'solid'", required: false, default: "'subtle'", description: 'Tinted background or solid fill' },
	{ name: 'weight', type: "'normal' | 'medium' | 'semibold' | 'bold'", required: false, default: "'medium'", description: 'How heavy the text is' },
	{ name: 'count', type: 'number', required: false, description: 'A number to show instead of text content' },
	{ name: 'max', type: 'number', required: false, default: '99', description: 'Caps the count as "99+"' },
	{ name: 'children', type: 'Snippet', required: false, description: 'The badge text' }],
	{ origin: 'lab' });

meta['Progress'] = m('Progress', 'One task row with a live percent bar.', 'feedback',
	'A full task row — status icon, label, optional detail line, live percent, and a filled bar. For work you can measure: uploads, downloads, import/export, processing N of M records. Merged from the LOAD-06 determinate specimen and the Progress bar; the pending icon is configurable and swaps to a check when complete. Approved from Lab candidate LOAD-06.',
	['Uploads, downloads, import/export', 'Processing N of M records'],
	['Unknown-length work - use YrkaWorking', 'Fetching content - use Skeleton'],
	[{ name: 'label', type: 'string', required: false, description: 'The main label' },
	{ name: 'description', type: 'string', required: false, description: 'The detail line, e.g. "Processing 42 of 100 records"' },
	{ name: 'value', type: 'number', required: false, default: '0', description: 'How far along (same units as max)' },
	{ name: 'max', type: 'number', required: false, default: '100', description: 'What counts as 100%' },
	{ name: 'completeLabel', type: 'string', required: false, default: "'Complete'", description: 'The label once finished' },
	{ name: 'showValue', type: 'boolean', required: false, default: 'true', description: 'Prints the live percent beside the bar' },
	{ name: 'ariaLabel', type: 'string', required: false, description: 'The name announced to screen readers (falls back to label)' },
	{ name: 'icon', type: 'IconComponent', required: false, default: 'Loader', description: 'The pending-state icon (swaps to a check when complete)' }],
	{ origin: 'lab' });

meta['Radio'] = m('Radio', 'Pick exactly one from a visible set.', 'selection',
	'A group of options where only one can be active. All options stay visible — good for 2 to 5 choices.',
	['Picking one option from 2-5 visible choices'],
	['More than 5 options - use Select', 'Picking several options - use Checkbox'],
	[{ name: 'label', type: 'string', required: true, description: 'The group label' },
	{ name: 'options', type: 'Option[]', required: true, description: 'The choices: { value, label, helper?, disabled? }' },
	{ name: 'value', type: 'string', required: false, description: 'The picked value (two-way)' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables every option' }],
	{ origin: 'lab' });

meta['ReviewSummary'] = m('ReviewSummary', 'A check-before-you-submit summary.', 'feedback',
	'A review layout of label/value pairs with optional edit buttons beside each row — the "look it over" screen in multi-step flows.',
	['Review screens in multi-step workflows', 'Summing up a form before submit'],
	['Read-only metadata - use KeyValue', 'The editable form itself - use FloatingInput/Select directly'],
	[{ name: 'title', type: 'string', required: false, description: 'The section title' },
	{ name: 'fields', type: 'Field[]', required: true, description: 'The rows: { label, value, onedit? }' },
	{ name: 'editLabel', type: 'string', required: false, default: "'Edit'", description: 'The edit button label' }],
	{ origin: 'organic' });

meta['SearchField'] = m('SearchField', 'A search box with icon and clear button.', 'forms',
	'A text input built for search: leading magnifier icon, clear button, and a real label for screen readers.',
	['Searching and filtering lists, tables, or content'],
	['Plain text entry - use FloatingInput'],
	[{ name: 'label', type: 'string', required: false, default: "'Search'", description: 'The accessible label' },
	{ name: 'value', type: 'string', required: false, description: 'The search text (two-way)' },
	{ name: 'placeholder', type: 'string', required: false, default: "'Search...'", description: 'Greyed-out hint text' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the field' },
	{ name: 'onSearch', type: '(value: string) => void', required: false, description: 'Runs when the search is submitted' }], { origin: 'lab' });

meta['SegmentedControl'] = m('SegmentedControl', 'A row of visible choices; pick one.', 'selection',
	'Two to four options shown side by side as connected segments. The active one is highlighted — good for view modes and toolbar settings.',
	['Switching between 2-4 view modes or settings', 'Picking an option inline in a toolbar'],
	['More than 4 options - use Select or Radio'],
	[{ name: 'options', type: 'Option[]', required: true, description: 'The choices: { id, label, disabled? }' },
	{ name: 'value', type: 'string', required: true, description: 'The active option id (two-way)' },
	{ name: 'label', type: 'string', required: false, default: "'Options'", description: 'The group label for screen readers' },
	{ name: 'onchange', type: '(value: string) => void', required: false, description: 'Runs when the pick changes' }],
	{ origin: 'lab' });

meta['Select'] = m('Select', 'A dropdown for picking one value.', 'forms',
	'A styled dropdown for choosing one value from a fixed list. Labels, errors, and helper text included.',
	['Picking one value from a fixed list', 'Dropdowns with 3 or more options'],
	['One or two simple options - use Radio or Checkbox', 'Picking several values - not supported'],
	[{ name: 'label', type: 'string', required: true, description: 'The visible field label' },
	{ name: 'options', type: 'Option[]', required: true, description: 'The choices: { value, label, disabled? }' },
	{ name: 'value', type: 'string', required: false, description: 'The picked value (two-way)' },
	{ name: 'placeholder', type: 'string', required: false, default: "'Select...'", description: 'Greyed-out hint text' },
	{ name: 'error', type: 'string', required: false, default: "''", description: 'Error message (empty means valid)' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the dropdown' }], { origin: 'lab' });

meta['Skeleton'] = m('Skeleton', 'A shimmering stand-in while content loads.', 'feedback',
	'Animated placeholders shaped like the content that is coming — text lines, cards, tables. Tells users *where* things will appear.',
	['Loading with a previewable layout'],
	['Unknown waits with no layout to preview - use LoadingState', 'Nothing coming at all - use EmptyState'],
	[{ name: 'variant', type: "'text' | 'card' | 'data'", required: false, default: "'text'", description: 'Which shape: text, card, or data' },
	{ name: 'motion', type: "'static' | 'pulse' | 'shimmer'", required: false, default: "'pulse'", description: 'Still, pulsing, or shimmering' },
	{ name: 'lines', type: 'number', required: false, default: '3', description: 'How many text lines' },
	{ name: 'rows', type: 'number', required: false, default: '3', description: 'How many data rows' },
	{ name: 'dataVariant', type: "'table' | 'list' | 'profile' | 'dashboard'", required: false, description: 'Which data layout to mimic' }],
	{ origin: 'lab' });

meta['Slider'] = m('Slider', 'Drag to pick a number in a range.', 'selection',
	'A draggable control for picking a number between a minimum and maximum — volume, brightness, and threshold controls.',
	['Picking a number from a continuous range'],
	['Typing an exact number - use FloatingInput', 'A few fixed steps - use SegmentedControl'],
	[{ name: 'label', type: 'string', required: false, description: 'The field label' },
	{ name: 'value', type: 'number', required: false, description: 'The current number (two-way)' },
	{ name: 'min', type: 'number', required: false, default: '0', description: 'Lowest allowed number' },
	{ name: 'max', type: 'number', required: false, default: '100', description: 'Highest allowed number' },
	{ name: 'step', type: 'number', required: false, default: '1', description: 'How much each nudge moves' },
	{ name: 'unit', type: 'string', required: false, description: 'Unit shown beside the number' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the slider' }],
	{ origin: 'lab' });

// PILL-02 shared source: Status's status/label/size props match the candidate
// directly; Pill is the underlying primitive (see the note above Pill).
meta['Status'] = m('Status', 'A colored word saying how something stands.', 'feedback',
	'A small badge pairing a color with a word: success, warning, danger, information, or neutral. The word always carries the meaning — color never works alone.',
	['Record states in lists and tables', 'Inline state words next to content'],
	['Letting users change the state - use Toggle or SegmentedControl'],
	[{ name: 'status', type: "'success' | 'warning' | 'danger' | 'information' | 'neutral'", required: true, description: 'Which state it shows' },
	{ name: 'label', type: 'string', required: true, description: 'The state word' },
	{ name: 'size', type: "'sm' | 'md'", required: false, default: "'md'", description: 'How big: small or medium' }],
	{ origin: 'lab' });

meta['StepIndicator'] = m('StepIndicator', 'Numbered steps showing where you are.', 'feedback',
	'A horizontal row of labelled steps with the current one marked. For processes with a fixed order.',
	['Multi-step forms and wizards', 'Showing progress through a fixed sequence'],
	['A single percent bar - use Progress', 'Steps in any order - use Tabs'],
	[{ name: 'steps', type: 'Step[]', required: true, description: 'The steps: { label }' },
	{ name: 'current', type: 'number', required: true, description: 'Which step is active, counting from 1 (1 = first step)' },
	{ name: 'completeLabel', type: 'string', required: false, default: "'Complete'", description: 'The label on finished steps' }],
	{ origin: 'lab' });

meta['Table'] = m('Table', 'A data table: columns, selection, expandable rows.', 'data',
	'A bordered table with headers and rows. Add checkboxes, expandable detail rows, and fully custom cells. Wide tables scroll sideways instead of squeezing.',
	['Grids with several columns', 'Rows the user selects or expands'],
	['Simple 1–2 point lists - use List or EntityRow', 'Phone-first layouts'],
	[{ name: 'columns', type: 'TableColumn[]', required: true, description: 'The columns: { id, label, align? }' },
	{ name: 'rows', type: 'Record<string, unknown>[]', required: false, default: '[]', description: 'The row data' },
	{ name: 'getRowId', type: '(row) => string', required: true, description: 'Gives each row a stable id' },
	{ name: 'cell', type: 'Snippet<[row, column]>', required: false, description: 'Draws one cell (pills, formatted values)' },
	{ name: 'selectable', type: 'boolean', required: false, default: 'false', description: 'Shows row checkboxes' },
	{ name: 'selected', type: 'string[]', required: false, default: '[]', description: 'Checked row ids (two-way)' },
	{ name: 'expandable', type: 'boolean', required: false, default: 'false', description: 'Rows open a detail row' },
	{ name: 'expandedId', type: 'string | null', required: false, default: 'null', description: 'The open row id (two-way)' },
	{ name: 'detail', type: 'Snippet<[row]>', required: false, description: 'Content of the open row' },
	{ name: 'rowActions', type: '(row) => MenuItem[]', required: false, description: 'Per-row overflow menu items (vertical 3-dot trigger, promoted from OVL-03)' },
	{ name: 'onRowAction', type: '(row, id) => void', required: false, description: 'Runs with the row and the picked action id' },
	{ name: 'rowActionsLabel', type: 'string', required: false, default: "'Row actions'", description: 'Base name announced to screen readers (row name appended)' },
	{ name: 'emptyText', type: 'string', required: false, default: "'No rows to show'", description: 'Text when there are no rows' }],
	{ origin: 'lab' });

meta['Tabs'] = m('Tabs', 'A tab bar for switching between peer sections.', 'navigation',
	'A keyboard-navigable row of tabs for peer sections of one page — same context, different data. Underline or background active indicator.',
	['Peer sections of the same page', 'Views that share context but show different data'],
	['Going to different pages - use NavItem or Breadcrumb', 'More than 5 tabs - rethink the pattern'],
	[{ name: 'items', type: 'TabItem[]', required: true, description: 'The tabs: { id, label, disabled? }' },
	{ name: 'value', type: 'string', required: false, description: 'The active tab id (two-way)' },
	{ name: 'variant', type: "'underline'", required: false, default: "'underline'", description: 'The look (only underline today)' },
	{ name: 'label', type: 'string', required: false, default: "'Sections'", description: 'Name announced to screen readers' },
	{ name: 'activeIndicator', type: "'underline' | 'background'", required: false, default: "'underline'", description: 'How the active tab is marked' },
	{ name: 'density', type: "'standard' | 'compact'", required: false, default: "'standard'", description: 'How tightly tabs are spaced' }],
	{ origin: 'lab' });

meta['TextArea'] = m('TextArea', 'A multi-line text box.', 'forms',
	'The form-field pattern stretched for longer writing: descriptions, notes, messages. Plain text in, plain text out — no rich-text editing.',
	['Collecting multi-line text (descriptions, notes, messages)'],
	['Single-line input - use FloatingInput', 'Formatted rich text - not supported'],
	[{ name: 'label', type: 'string', required: true, description: 'The visible field label' },
	{ name: 'value', type: 'string', required: false, description: 'The field value (two-way)' },
	{ name: 'placeholder', type: 'string', required: false, default: "''", description: 'Greyed-out hint text' },
	{ name: 'rows', type: 'number', required: false, default: '4', description: 'How many lines tall it starts' },
	{ name: 'error', type: 'string', required: false, default: "''", description: 'Error message (empty means valid)' },
	{ name: 'hint', type: 'string', required: false, description: 'Short explainer in an Info tooltip above the field' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the field' }], { origin: 'lab' });

meta['Timer'] = m('Timer', 'A ticking timer with a rotating hand and synced digits.', 'feedback',
	'A compact neutral timer card: a stopwatch-style timer icon with a hand that sweeps across the dial beside mm:ss or h:mm:ss digits. Pass duration (seconds) for a countdown to zero; omit it to count up. The hand sweeps smoothly between second ticks, holds under reduced motion, and freezes when a countdown reaches zero.',
	['Countdowns and elapsed-time readouts', 'Session and task durations'],
	['Calendar dates - format them directly'],
	[{ name: 'duration', type: 'number', required: false, description: 'Countdown length in seconds; omit for a count-up timer' },
	{ name: 'running', type: 'boolean', required: false, default: 'true', description: 'Whether the timer is ticking' },
	{ name: 'size', type: "'sm' | 'md' | 'lg'", required: false, default: "'md'", description: 'How big: small, medium, or large' },
	{ name: 'label', type: 'string', required: false, default: "''", description: 'Accessible name applied via aria-label' },
	{ name: 'showDigits', type: 'boolean', required: false, default: 'true', description: 'Shows the time digits beside the timer icon' },
	{ name: 'class', type: 'string', required: false, description: 'Extra classes on the root element.' }],
	{ origin: 'organic' });

meta['Toast'] = m('Toast', 'A brief popup that dismisses itself.', 'feedback',
	'Small notifications driven by a store, not by markup: call toasts.push({ title, tone }) from anywhere and it appears, then leaves on its own.',
	['Confirming something just worked', 'Short feedback that blocks nothing'],
	['Errors needing action - use Dialog or InlineError'],
	[{ name: '(store)', type: 'toasts store', required: false, description: 'There are no component props — trigger with toasts.push().' }],
	{ origin: 'lab' });

meta['Toggle'] = m('Toggle', 'An on/off switch. Flipping it applies immediately.', 'selection',
	'A switch-style control for yes/no values. Flipping it takes effect right away — there is no submit step.',
	['Turning a feature on or off, effective immediately', 'Switching between two states'],
	['Part of a form that submits later - use Checkbox'],
	[{ name: 'label', type: 'string', required: false, description: 'The visible label' },
	{ name: 'checked', type: 'boolean', required: false, description: 'Whether it is on (two-way)' },
	{ name: 'disabled', type: 'boolean', required: false, default: 'false', description: 'Disables the toggle' },
	{ name: 'helper', type: 'string', required: false, default: "''", description: 'Smaller text under the label' }],
	{ origin: 'lab' });

meta['Tooltip'] = m('Tooltip', 'A small hint on hover or keyboard focus.', 'overlays',
	'A floating hint attached to a control. Hidden entirely on touch devices — never put anything essential in one.',
	['Extra context for icon-only buttons', 'Hints for cramped or truncated content'],
	['Must-know information - it never appears on touch'],
	[{ name: 'content', type: 'string', required: true, description: 'The hint text' },
	{ name: 'placement', type: "'center' | 'right' | 'left'", required: false, default: "'center'", description: 'Side-to-side position' },
	{ name: 'direction', type: "'top' | 'bottom' | 'left' | 'right'", required: false, default: "'top'", description: 'Which side of the trigger it floats on (flips inward near viewport edges)' },
	{ name: 'size', type: "'sm' | 'md'", required: false, default: "'sm'", description: 'How big: small or medium' },
	{ name: 'children', type: 'Snippet', required: true, description: 'The control it attaches to' }],
	{ origin: 'lab' });

meta['YrkaWorking'] = m('YrkaWorking', 'A "working on it" animation for AI waits.', 'motion',
	'An animated thinking indicator for the Command Centre while the system processes. For unknown-length waits with no layout to preview.',
	['Showing the system is processing', 'Long operations with no measurable end'],
	['Plain loading - use LoadingState', 'Measurable progress - use Progress'],
	[],
	{ origin: 'lab' });

/**
 * Auto-discover all production components from the filesystem.
 * LAZY glob: keys give the id list without loading any component module.
 * The live component is only imported on demand via getComponent().
 */
const componentModules = import.meta.glob('/src/lib/sida/components/*.svelte');

const discoveredIds = Object.keys(componentModules).map((path) => {
	const fileName = path.split('/').pop()!;
	return fileName.replace('.svelte', '');
});

function resolveImportPath(id: string): string {
	return `$lib/sida/components/${id}.svelte`;
}

/** Resolve a component's live instance by id (used by the docs demo renderer).
 *  Imports ONLY the requested component — never the full component set. */
export async function getComponent(id: string): Promise<Component | undefined> {
	const loader = componentModules[`/src/lib/sida/components/${id}.svelte`];
	if (!loader) return undefined;
	const mod = (await loader()) as { default: Component };
	return mod.default;
}

// Props are sourced from the ACTUAL component source (see
// scripts/extract-component-metadata.mjs). Where the source carries no JSDoc,
// the hand-typed prop metadata above supplies the description/default, so the
// docs table is never blank and can never drift from reality.
for (const [id, props] of Object.entries(componentProps)) {
	if (!meta[id]) continue;
	// Store-driven components (Toast) have no Props interface, so the
	// extractor emits []. Keep their handwritten/synthetic registry rows
	// instead of overwriting them with an empty list.
	if (props.length === 0) continue;
	const handwritten = new Map(meta[id].props.map((p) => [p.name, p]));
	meta[id].props = props.map((p) => {
		const prev = handwritten.get(p.name);
		return {
			...p,
			default: p.default ?? prev?.default,
			description: p.description || prev?.description || ''
		};
	});
}

export function getAllComponents(): ComponentDoc[] {
	return discoveredIds.map((id) => {
		const m = meta[id];
		return {
			id,
			name: m?.name ?? id,
			tagline: m?.tagline ?? `The ${id} component`,
			category: m?.category ?? 'uncategorized',
			importPath: resolveImportPath(id),
			description: m?.description ?? '',
			useWhen: m?.useWhen ?? [],
			avoidWhen: m?.avoidWhen ?? [],
			props: m?.props ?? [],
			videoUrl: m?.videoUrl,
			origin: m?.origin,
		};
	});
}

export function getComponentById(id: string): ComponentDoc | undefined {
	const m = meta[id];
	if (!m) return undefined;
	return {
		id,
		name: m.name,
		tagline: m.tagline,
		category: m.category,
		importPath: resolveImportPath(id),
		description: m.description,
		useWhen: m.useWhen,
		avoidWhen: m.avoidWhen,
		props: m.props,
		videoUrl: m.videoUrl,
		origin: m.origin,
	};
}

export function getComponentsByCategory(): Array<{ category: Category; components: ComponentDoc[] }> {
	const all = getAllComponents();
	const grouped = new Map<string, ComponentDoc[]>();
	for (const c of all) {
		const list = grouped.get(c.category) ?? [];
		list.push(c);
		grouped.set(c.category, list);
	}
	return categories
		.filter((cat) => grouped.has(cat.id))
		.sort((a, b) => a.order - b.order)
		.map((cat) => ({
			category: cat,
			components: grouped.get(cat.id)!.sort((a, b) => a.name.localeCompare(b.name)),
		}));
}

export function searchComponents(query: string): ComponentDoc[] {
	const q = query.toLowerCase().trim();
	if (!q) return getAllComponents();
	return getAllComponents().filter(
		(c) =>
			c.name.toLowerCase().includes(q) ||
			c.tagline.toLowerCase().includes(q) ||
			c.description.toLowerCase().includes(q) ||
			c.props.some((p) => p.name.toLowerCase().includes(q))
	);
}
