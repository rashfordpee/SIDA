import type { CandidateMeta, LabFamily } from './foundation/types';

import IN01 from './candidates/inputs/IN-01.svelte';
import IN03 from './candidates/inputs/IN-03.svelte';
import IN04 from './candidates/inputs/IN-04.svelte';
import IN05 from './candidates/inputs/IN-05.svelte';
import CHK01 from './candidates/selection/CHK-01.svelte';
import TOG01 from './candidates/selection/TOG-01.svelte';
import SLD01 from './candidates/selection/SLD-01.svelte';
import SGC01 from '$lib/sida/components/SegmentedControl.svelte';
import STP01 from './candidates/steps/STP-01.svelte';
import CARD01 from './candidates/cards/CARD-01.svelte';
import CARD03 from './candidates/cards/CARD-03.svelte';
import CARD04 from './candidates/cards/CARD-04.svelte';
import CARD05 from './candidates/cards/CARD-05.svelte';
import SKEL01 from './candidates/loading/SKEL-01.svelte';
import SKEL02 from './candidates/loading/SKEL-02.svelte';
import SKEL03 from './candidates/loading/SKEL-03.svelte';
import LOAD01 from './candidates/loading/LOAD-01.svelte';
import LOAD06 from './candidates/loading/LOAD-06.svelte';
import LOAD07 from './candidates/loading/LOAD-07.svelte';
import BTN01 from './candidates/buttons/BTN-01.svelte';
import BTN03 from './candidates/buttons/BTN-03.svelte';
import TOAST01 from './candidates/notifications/TOAST-01.svelte';
import TOAST02 from './candidates/notifications/TOAST-02.svelte';
import TOAST03 from './candidates/notifications/TOAST-03.svelte';
import ERR01 from './candidates/errors/ERR-01.svelte';
import ERR02 from './candidates/errors/ERR-02.svelte';
import ERR03 from './candidates/errors/ERR-03.svelte';
import ERR04 from './candidates/errors/ERR-04.svelte';
import ERR05 from './candidates/errors/ERR-05.svelte';
import EMPTY01 from './candidates/empty/EMPTY-01.svelte';
import EMPTY02 from './candidates/empty/EMPTY-02.svelte';
import EMPTY04 from './candidates/empty/EMPTY-04.svelte';
import PILL01 from './candidates/pills/PILL-01.svelte';
import PILL02 from './candidates/pills/PILL-02.svelte';
import PILL03 from './candidates/pills/PILL-03.svelte';
import TAB01 from './candidates/tabs/TAB-01.svelte';
import TAB03 from './candidates/tabs/TAB-03.svelte';
import DATA01 from './candidates/data/DATA-01.svelte';
import DATA02 from './candidates/data/DATA-02.svelte';
import DATA03 from './candidates/data/DATA-03.svelte';
import DATA04 from './candidates/data/DATA-04.svelte';
import OVL01 from './candidates/overlays/OVL-01.svelte';
import OVL02 from './candidates/overlays/OVL-02.svelte';
import OVL03 from './candidates/overlays/OVL-03.svelte';
import OVL04 from './candidates/overlays/OVL-04.svelte';
import OVL05 from './candidates/overlays/OVL-05.svelte';
import OVL06 from './candidates/overlays/OVL-06.svelte';
import NAV01 from './candidates/navigation/NAV-01.svelte';
import NAV02 from './candidates/navigation/NAV-02.svelte';
import ID01 from './candidates/identity/ID-01.svelte';
import ID02 from './candidates/identity/ID-02.svelte';
import ID03 from './candidates/identity/ID-03.svelte';
import MG01 from './candidates/masonry/MG-01.svelte';
import MG02 from './candidates/masonry/MG-02.svelte';
import MG03 from './candidates/masonry/MG-03.svelte';
import FB01 from './candidates/feedback/FB-01.svelte';
import FB02 from './candidates/feedback/FB-02.svelte';
import FB03 from './candidates/feedback/FB-03.svelte';
import FB04 from './candidates/feedback/FB-04.svelte';
import MOTION01 from './candidates/motion/MOTION-01.svelte';
import MOTION02 from './candidates/motion/MOTION-02.svelte';
import CAR01 from './candidates/carousel/CAR-01.svelte';
import MARQ01 from './candidates/marquee/MARQ-01.svelte';


import InputSpecimen from './demos/InputSpecimen.svelte';
import CardMediaDemo from './demos/CardMediaDemo.svelte';
import WorkingDemo from './demos/WorkingDemo.svelte';
import SkeletonArticle from './demos/SkeletonArticle.svelte';
import SkeletonCard from './demos/SkeletonCard.svelte';
import SkeletonData from './demos/SkeletonData.svelte';
import ButtonsDemo from './demos/ButtonsDemo.svelte';
import ToastDemo from './demos/ToastDemo.svelte';
import TabsDemo from './demos/TabsDemo.svelte';
import PillsDemo from './demos/PillsDemo.svelte';

export const families: LabFamily[] = [
	{
		id: 'inputs',
		label: 'Inputs',
		blurb: 'Text, textarea, password, search, number, select, searchable select, date, PIN and file upload — one cohesive form family, plus a grouped-settings fieldset.',
		stage: { kind: 'form', defaultViewport: 'desktop', columns: 3, maxWidth: 440 },
		docs: [
			{
				title: 'Floating label behaviour',
				tone: 'accent',
				paragraphs: [
					'Resting: the label sits inside the field area. On focus or non-empty it lifts to occupy the upper stroke area of the outline and becomes a compact label.',
					'All treatments share the same typography, spacing, radius (4px) and semantic tokens, so the choice is about emphasis, not about importing a foreign style.'
				]
			}
		]
	},
	{
		id: 'selection',
		label: 'Selection & range',
		blurb: 'Checkbox, radio, toggle and slider — the building blocks of settings and filters.',
		stage: { kind: 'form', defaultViewport: 'desktop', columns: 2, maxWidth: 480, pad: 24, centered: true }
	},
	{
		id: 'cards',
		label: 'Cards',
		blurb: 'Media + content and overlay architectures for Hall of Fame, editorial and media experiences — all using one shared fixture.',
		stage: { kind: 'card', defaultViewport: 'desktop', columns: 3, maxWidth: 360 },
		docs: [
			{
				title: 'Shared fixture',
				tone: 'information',
				paragraphs: [
					'Every candidate renders the same image, title, copy and action so the only thing changing is the component treatment. Use the per-candidate viewport control to watch cards re-flow and crop inside their own frame — the desktop card is never simply scaled down.'
				]
			}
		]
	},
	{
		id: 'loading',
		label: 'Loading & skeletons',
		blurb: 'Content skeletons and the single branded YrkaWorking processing mark with scale and context controls, plus a determinate-progress specimen.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 520 },
		docs: [
			{
				title: 'Loading taxonomy',
				tone: 'accent',
				paragraphs: [
					'Skeleton — use when content/data is being fetched and the expected geometry is known (feeds, tables, profiles, cards, media metadata).',
					'YrkaWorking — use when YOUreka is actively processing an operation or request (Command Centre request, multi-step action, preparing a structured result).',
					'Determinate progress — use only when measurable completion exists (upload, download, multi-step process, file processing).',
					'Compact inline loading — only where a very compact operation truly requires it. Do not mix these patterns.'
				]
			}
		]
	},
	{
		id: 'buttons',
		label: 'Buttons',
		blurb: 'Core action buttons (primary → secondary → danger → ghost/subtle as one prominence continuum) plus a dense toolbar variant.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 640, centered: true }
	},
	{
		id: 'notifications',
		label: 'Notifications',
		blurb: 'Restrained toasts that avoid heavy generic rounded treatments.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 3, maxWidth: 380 },
		docs: [
			{
				title: 'Floating vs inline',
				tone: 'information',
				paragraphs: [
					'Floating toasts suit short, non-blocking confirmations at the transient top/right edge. Inline feedback (see the Errors family) suits messages that must stay attached to the content they concern.'
				]
			}
		]
	},
	{
		id: 'errors',
		label: 'Errors',
		blurb: 'Error as a system — field, section, transaction, page and not-found levels, each with its own component.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 520 },
		docs: [
			{
				title: 'Error levels',
				tone: 'danger',
				paragraphs: [
					'Field error — bound directly to a form control (ERR-01). Inline/section error — something inside a content region failed (ERR-02). Transaction/action error — an attempted operation failed (ERR-03). Page/content error — a larger resource could not load (ERR-04). Not-found/404 — destination does not exist (ERR-05).',
					'One giant red toast is not the answer to all five.'
				]
			}
		]
	},
	{
		id: 'empty',
		label: 'Empty states',
		blurb: 'Tiny table empties through full recovery states — hierarchy appropriate to available space.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 520 }
	},
	{
		id: 'pills',
		label: 'Pills & badges',
		blurb: 'Count badges, status pills, tags and filter chips with visual-centre alignment.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 3, maxWidth: 640, pad: 24, centered: true },
		docs: [
			{
				title: 'Badge · Status · Tag · Chip',
				tone: 'accent',
				paragraphs: [
					'Badge/count — a numeric count or notification indicator. Status — the word is the primary cue, colour supports it. Tag — a removable label on an item. Filter chip — a selectable filter condition. Related, but not interchangeable.',
					'Text + pill rows use visual centre alignment, never baseline alignment.'
				]
			}
		]
	},
	{
		id: 'tabs',
		label: 'Tabs',
		blurb: 'Peer sub-sections of one context — an underline bar (standard or compact density) and a contained switcher.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 640 },
		docs: [
			{
				title: 'Primary navigation ≠ page tabs',
				tone: 'information',
				paragraphs: [
					'Tabs switch peer sub-sections inside one page/context (e.g. Overview / Activity / Settings). Primary product navigation and InfoNET are not rebuilt in this lab.'
				]
			}
		]
	},
	{
		id: 'data',
		label: 'Data & lists',
		blurb: 'Data tables, structured lists, key/value detail rows, table states and pagination that stay tables on mobile.',
		stage: { kind: 'table', defaultViewport: 'desktop', columns: 1 }
	},
	{
		id: 'overlays',
		label: 'Overlays',
		blurb: 'Dialog, sheet, menus and tooltips — chosen per context, never modal-as-a-universal-answer. Includes a destructive-confirmation dialog and a phone bottom sheet.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 640, height: 520, pad: 28, centered: true }
	},
	{
		id: 'navigation',
		label: 'Navigation',
		blurb: 'Breadcrumb, back navigation and pagination affordances.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 720 }
	},
	{
		id: 'steps',
		label: 'Steps & progress',
		blurb: 'A restrained step/progress indicator for multi-step forms and wizards — one horizontal track, no decorative nodes.',
		stage: { kind: 'form', defaultViewport: 'desktop', columns: 1, maxWidth: 520, pad: 24, centered: true },
		docs: [
			{
				title: 'Progress from the current step',
				tone: 'accent',
				paragraphs: [
					'The fill is derived from the current step: step 6 of 7 resolves to about 86%, the final step to 100%. No numbered circles, checkmark nodes or connector lines — one track under a "Step N: title" row.'
				]
			}
		]
	},
	{
		id: 'masonry',
		label: 'Masonry',
		blurb: 'Content-discovery masonry layouts for galleries, Hall of Fame archives, featured stories and media collections.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 1000, pad: 24, centered: true },
		docs: [
			{
				title: 'Masonry, disciplined',
				tone: 'accent',
				paragraphs: [
					'Masonry here means varied card heights that still read as one structured wall — a small aspect-ratio ladder (16:9, 4:3, 1:1, 4:5, 3:4), consistent gutters, and a 4px/8px radius only. Use it for image-first discovery; do not use it when scan order must be strictly linear (prefer a list or table).'
				]
			}
		]
	},
	{
		id: 'feedback',
		label: 'Feedback & engagement',
		blurb: 'Inline engagement strips — react, comment, share, save — for news, notices, stories and media content.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 560, pad: 24, centered: true },
		docs: [
			{
				title: 'Reactions, not social widgets',
				tone: 'accent',
				paragraphs: [
					'The reaction picker behaves like a familiar popover (click to open, pick, dismiss) but is styled native to SIDA: lucide icons, token colours, 4px/8px radius, restrained counts. Use for lightweight engagement on content surfaces; do not use as a notification, a bookmark-only control, or where a full action set belongs in a menu.'
				]
			}
		]
	},
	{
		id: 'motion',
		label: 'Motion',
		blurb: 'Reusable feedback motion — disintegration for deletion and a celebration burst for positive milestones.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 560, pad: 24, centered: true },
		docs: [
			{
				title: 'Feedback, not decoration',
				tone: 'accent',
				paragraphs: [
					'Both effects are SIDA interaction feedback, never the primary visual element. Particles use the active theme/accent palette and respect prefers-reduced-motion (fade/scale instead of particles). Use for deliberate deletion or positive milestones; do not use as loading, navigation, or a permanent glow.'
				]
			}
		]
	},
	{
		id: 'identity',
		label: 'Identity',
		blurb: 'Avatar, monogram fallback, avatar groups, entity rows and profile identity rows on the shared member identity concept.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 2, maxWidth: 520, pad: 24, centered: true }
	},
	{
		id: 'carousel',
		label: 'Carousel',
		blurb: 'A standalone carousel with autoplay, swipe/drag, and a segmented progress-bar row across the top of the frame — one segment per slide, filling with the loop.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 720, pad: 24, centered: true }
	},
	{
		id: 'marquee',
		label: 'Marquee',
		blurb: 'An ambient continuous ticker for supplementary content — one speed, one direction, pausable and motion-safe.',
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 720, pad: 24, centered: true }
	}
];


export const candidates: CandidateMeta[] = [
	{
		id: 'IN-01',
		name: 'Floating outline — emphasis property',
		character: 'Minimal',
		family: 'inputs',
		candidate: IN01,
		demo: InputSpecimen,
		demoProps: { field: IN01 },
		thesis: 'One floating outline field whose focus emphasis (restrained vs strong) is a property — not a separate component.',
		purpose: 'A floating-label outlined field where the label lifts into the outline on focus or value. The emphasis property switches the floated label tint between a restrained ink treatment and an accent tint; the focus border is always the accent token.',
		useWhen: 'Forms where the UI should recede (restrained) or transactional workflows where the active field must be obvious (strong).',
		avoidWhen: 'Very quiet surfaces where the accent colour on every focus would compete with status accents.',
		placement: 'Inside a form; adjacent to fields; content surface.',
		states: 'Default, focus (two emphasis levels), populated, disabled, required, error, helper, optional, prefix/suffix.',
		responsive: 'Single-column on mobile; fields widen to their grid cell on tablet/desktop; the label never overlaps content at any width.',
		a11y: 'Real <label> association, aria-invalid + aria-describedby for error/helper, 16px input text against iOS zoom, focus-visible ring, disabled semantics.',
		note: 'The label bg matches the field surface so it visually occupies the outline without breaking it.'
	},
	{
		id: 'IN-03',
		name: 'Traditional external label',
		character: 'Utility',
		family: 'inputs',
		candidate: IN03,
		demo: InputSpecimen,
		demoProps: { field: IN03 },
		thesis: 'The classic always-visible label above the field — maximum clarity, minimum ambiguity, the label never moves.',
		purpose: 'The canonical label-above-field treatment with no moving parts. The baseline every other input candidate is measured against.',
		useWhen: 'Long or complex forms; accessible-first public flows; any place where a moving label could be mistaken for a placeholder.',
		avoidWhen: 'Space-constrained toolbars or compact surfaces where external labels push the form taller.',
		placement: 'Inside a form; page-level content; workflows.',
		states: 'Default, focus, populated, disabled, required, error, helper, optional, prefix/suffix.',
		responsive: 'Label and field stack in one column; comfortable at 320px and above.',
		a11y: 'Canonical label/control pairing; placeholder never carries meaning (validation errors never rely on placeholder text).'
	},
	{
		id: 'IN-04',
		name: 'Minimal filled / quiet field',
		character: 'Minimal',
		family: 'inputs',
		candidate: IN04,
		demo: InputSpecimen,
		demoProps: { field: IN04 },
		thesis: 'A quiet filled-surface field with no outline; the label floats inside the tint and never needs a mask.',
		purpose: 'A filled-surface field with a floating compact label that stays fully inside the tinted area on focus or value.',
		useWhen: 'Toolbars, filters and compact surfaces where outlines feel heavy; searchable panels; settings clusters.',
		avoidWhen: 'Forms on unconstrained canvas where the filled surface would read as a disabled field.',
		placement: 'Table toolbars, filter bars, content surfaces, compact settings.',
		states: 'Default, focus (accent border), populated, disabled, required, error, helper, optional.',
		responsive: 'Full width at mobile; shrinks to grid cells at larger widths.',
		a11y: 'Real label association; focus-visible ring; disabled semantics; 16px text against iOS zoom.',
		note: 'No border crossing means the label mask is unnecessary — it floats fully inside the tint.'
	},
	{
		id: 'IN-05',
		name: 'Fieldset — grouped settings',
		character: 'Structured',
		family: 'inputs',
		candidate: IN05,
		thesis: 'A grouped-settings fieldset: title, supporting description, grouped controls, optional help/footer and a scoped action.',
		purpose: 'The container for related form controls in profile, security, settings, governance and configuration forms.',
		useWhen: 'Profile, security, settings, governance, configuration forms — any group of related fields that share one purpose.',
		avoidWhen: 'A single isolated field (a plain field is enough) or a whole page that is not really a group.',
		placement: 'Settings pages, profile pages, governance and configuration surfaces.',
		states: 'Default, action busy, saved confirmation, field errors inside the group.',
		responsive: 'Fields reflow to one column at 320px; two columns inside the group on wider frames.',
		a11y: 'Real <fieldset>/<legend> or an equivalent labelled section; every inner control keeps its own label.',
		note: 'Composes the real field candidates — the grouping is the component, not the fields.'
	},
	{
		id: 'CHK-01',
		name: 'Checkbox + radio set',
		character: 'Structured',
		family: 'selection',
		candidate: CHK01,
		thesis: 'A governed checkbox and radio set — 4px corner controls, accent selection, helper per option, full disabled support.',
		purpose: 'Checkbox and radio controls in the same governed form family as the inputs.',
		useWhen: 'Settings, filters, multi-select lists and single-choice groups.',
		avoidWhen: 'Simple on/off of a single preference (prefer TOG-01) or bulk row selection in dense tables (native checkboxes in the row).',
		placement: 'Inside forms, filter panels, settings clusters.',
		states: 'Unchecked, checked, indeterminate-ready, hover, focus, disabled, mixed helpers.',
		responsive: 'Stacks vertically at 320px; options can sit in two columns at tablet widths.',
		a11y: 'Native inputs + labels, fieldset/legend grouping, aria-checked via native state, focus-visible ring, disabled semantics.'
	},
	{
		id: 'TOG-01',
		name: 'Toggle switch',
		character: 'Utility',
		family: 'selection',
		candidate: TOG01,
		thesis: 'A single switch for a binary preference with an adjacent label and optional helper.',
		purpose: 'An immediate on/off switch whose rounded track is the one deliberate exception to the 4px ladder — it is a physical switch, not a container.',
		useWhen: 'Immediate on/off settings where the state is self-evident and takes effect at once.',
		avoidWhen: 'Options inside a multi-choice group (prefer radio) or anything that needs validation before applying.',
		placement: 'Settings rows, admin panels, inline preferences.',
		states: 'Off, on, disabled, hover, focus.',
		responsive: 'Label wraps to the left of the switch at all widths.',
		a11y: 'role=switch + aria-checked, real button semantics, focus-visible ring, disabled semantics.',
		note: 'Rounded track is the one deliberate exception to the 4px ladder — it is a physical switch, not a container.'
	},
	{
		id: 'SLD-01',
		name: 'Slider',
		character: 'Utility',
		family: 'selection',
		candidate: SLD01,
		thesis: 'A range slider with an accent fill leading the thumb and a live numeric readout.',
		purpose: 'A governed range input for numeric ranges with meaningful granularity.',
		useWhen: 'Numeric ranges with meaningful granularity — budgets, limits, thresholds.',
		avoidWhen: 'A few discrete choices (prefer select/chips) or precise input (prefer a number field).',
		placement: 'Settings, filter panels, configuration surfaces.',
		states: 'Default, focused (native focus ring), disabled, value readout live.',
		responsive: 'Full width on mobile; capped width on desktop.',
		a11y: 'Native range input semantics, labelled, tabular-nums readout, keyboard arrows/Home/End work natively.',
		note: 'Determinate progress is a separate concern (see the Loading taxonomy).'
	},
	{
		id: 'SGC-01',
		name: 'Segmented control',
		character: 'Utility',
		family: 'selection',
		candidate: SGC01,
		thesis: 'A contained radiogroup where the active option is a raised pill inside a recessed rounded track — for switching between a small set of mutually exclusive options.',
		purpose: 'A compact segmented switcher for settings and preferences where options are self-evident and take effect immediately.',
		useWhen: 'Binary or ternary settings (theme, font size, view mode) where the control sits inline in a settings row or toolbar.',
		avoidWhen: 'Navigation between page sections (use tabs) or more than 4-5 options (use a select or radio group).',
		placement: 'Settings rows, filter bars, toolbars, preference panels.',
		states: 'Selected (accent pill), unselected, disabled, hover, focus.',
		responsive: 'Wraps naturally; options truncate or scroll in tight containers at 320px.',
		a11y: 'role=radiogroup with role=radio on each option, aria-checked, roving tabindex, arrow-key navigation.',
		note: 'The active pill is vertically centered in the track via items-center and consistent padding.'
	},
	{
		id: 'CARD-01',
		name: 'Media + content — radius & density controls',
		character: 'Structured',
		family: 'cards',
		candidate: CARD01,
		demo: CardMediaDemo,
		demoProps: { card: CARD01 },
		thesis: 'One card whose radius (4px/8px) and density (standard/compact) are controls — the retired CARD-02 differences live here now.',
		purpose: 'A single media card whose radius ladder and content density are auditioned as properties rather than separate candidates.',
		useWhen: 'Feeds, halls of fame, directories and lists where many cards sit together; featured content when density is standard.',
		avoidWhen: 'High-profile editorial moments that deserve the overlay treatments.',
		placement: 'Card grids, feeds, content surfaces.',
		states: 'Default, hover (lift + media zoom), focus on the action, pressed.',
		responsive: 'Single column at 320px; 2 columns at 768px; 3+ columns at wide frames; media crops by object-cover, title wraps cleanly.',
		a11y: 'Real heading hierarchy, descriptive alt text, focus-visible on the action, decorative icon aria-hidden.',
		note: 'Uses the approved radius ladder and the SIDA shadow-sm/md elevation.'
	},
	{
		id: 'CARD-03',
		name: 'Media + content — horizontal',
		character: 'Responsive',
		family: 'cards',
		candidate: CARD03,
		thesis: 'Media left, content right on wide frames, collapsing to a vertical card at narrow widths — driven by container queries.',
		purpose: 'A responsive card that transforms horizontal → vertical inside its own frame rather than scaling down.',
		useWhen: 'Wide desktop rails, side-by-side listing rows, features where the image benefits from height.',
		avoidWhen: 'Narrow columns where the horizontal treatment would squeeze text to unreadable widths.',
		placement: 'Desktop content surfaces, feature rows, list views.',
		states: 'Default, hover (media zoom), focus on the action.',
		responsive: 'True horizontal-to-vertical transformation driven by the frame width — not a scaled desktop card.',
		a11y: 'Alt text, heading hierarchy, focus-visible action, image aria-hidden where purely decorative.',
		note: 'Uses container queries: switch the viewport control to watch the transform.'
	},
	{
		id: 'CARD-04',
		name: 'Overlay — lower-left on image',
		character: 'Editorial',
		family: 'cards',
		candidate: CARD04,
		thesis: 'A tall editorial card where the image is the surface and text sits lower-left over a restrained scrim.',
		purpose: 'An image-background card with a subtle bottom fade for text contrast.',
		useWhen: 'Hall of Fame, editorial features, showcases where the image should dominate.',
		avoidWhen: 'Dense lists or anything that must stay quiet — overlay text is a statement.',
		placement: 'Hero features, editorial grids, Hall of Fame.',
		states: 'Default, hover (media zoom + lift), focus on the action.',
		responsive: 'Tall portrait at 320px, wider landscape at 768px+ via container queries; text reflows inside the inset padding.',
		a11y: 'Descriptive alt, text contrast assured by the scrim, focus ring on the inverse-friendly action, white text on image.',
		note: 'The scrim is a restrained bottom fade — no gratuitous gradient drama.'
	},
	{
		id: 'CARD-05',
		name: 'Overlay — bottom content band',
		character: 'Structured',
		family: 'cards',
		candidate: CARD05,
		thesis: 'Image fills the card while a solid content band anchors title, meta and action — readability without relying on scrims.',
		purpose: 'An image-backed card with a solid canvas content band for guaranteed text contrast.',
		useWhen: 'Media lists where readability must be guaranteed without relying on image contrast or scrims.',
		avoidWhen: 'Where the image should remain fully unobstructed.',
		placement: 'Media feeds, galleries, editorial indexes.',
		states: 'Default, hover (media zoom), focus on the action.',
		responsive: '16:9 media crops; the band reflows at 320px with title + meta stacking.',
		a11y: 'Alt text, real text surface (band is solid canvas, not a translucent overlay), focus-visible action.',
		note: 'A deliberate alternative to the scrim — same intent, harder surface.'
	},
	{
		id: 'SKEL-01',
		name: 'Text skeleton',
		character: 'Minimal',
		family: 'loading',
		candidate: SKEL01,
		demo: SkeletonArticle,
		thesis: 'Text geometry (title + lines) as skeleton bars with a motion control and a skeleton-vs-final reference toggle.',
		purpose: 'Skeleton bars approximating a title plus paragraph lines while text content is being fetched, shown in context against the final article.',
		useWhen: 'Loading headlines, descriptions and body copy where the geometry is known.',
		avoidWhen: 'Generic system processing (use YrkaWorking) or unknown geometry (use a loading state).',
		placement: 'Content surfaces, article/detail loading, module bodies.',
		states: 'Static, subtle pulse, subtle shimmer.',
		responsive: 'Bars reflow to the container width; wrapped by the frame at every width.',
		a11y: 'role=status with sr-only text; reduced-motion disables the animation.',
		note: 'Uses the elevated surface token — no arbitrary grey blocks.'
	},
	{
		id: 'SKEL-02',
		name: 'Media card skeleton',
		character: 'Structured',
		family: 'loading',
		candidate: SKEL02,
		demo: SkeletonCard,
		thesis: 'The media card’s exact geometry (media, eyebrow, title, copy, footer) as skeleton blocks, judged against the live CARD-01.',
		purpose: 'The geometry of a media card — media region, eyebrow, title and copy lines — while the real card loads.',
		useWhen: 'Card feeds, halls of fame, galleries whose cards are known in advance.',
		avoidWhen: 'Regions with unknown or heterogeneous card shapes.',
		placement: 'Card grids and feeds.',
		states: 'Static, subtle pulse, subtle shimmer.',
		responsive: 'Matches the card grid columns at each breakpoint; media aspect 16:9.',
		a11y: 'role=status + sr-only text; reduced-motion disables animation.',
		note: 'Geometry approximates final content — never a giant grey block.'
	},
	{
		id: 'SKEL-03',
		name: 'Data skeleton',
		character: 'Data-heavy',
		family: 'loading',
		candidate: SKEL03,
		demo: SkeletonData,
		thesis: 'A table’s column skeleton with the same motion and reference controls, matched against the real populated table.',
		purpose: 'Skeleton geometry for tables, lists, profiles and dashboard regions while data loads.',
		useWhen: 'Loading database content, feeds, tables, profiles and dashboards with known column/list geometry.',
		avoidWhen: 'Processing indicators for operations (use YrkaWorking) or measurable progress (determinate).',
		placement: 'Data tables, dashboards, list views, profile regions.',
		states: 'Static, subtle pulse, subtle shimmer; table / list / profile / dashboard variants.',
		responsive: 'Table keeps its column skeleton and scrolls horizontally at mobile; dashboard tiles grid at width.',
		a11y: 'role=status + sr-only text; reduced-motion disables animation.',
		note: 'Separate from YrkaWorking — this is content-fetch, not processing.'
	},
	{
		id: 'LOAD-01',
		name: 'YrkaWorking — size & context',
		character: 'Brand',
		family: 'loading',
		candidate: LOAD01,
		demo: WorkingDemo,
		thesis: 'One branded working mark whose scale and context are properties, preserving the ray-pulse + green-inspection motion without a spinner.',
		purpose: 'The branded working mark as one candidate with a scale control (24–56px) and context switching (inline conversation, compact processing row, larger Mainframe state).',
		useWhen: 'When YOUreka is actively processing — Command Centre resolution, preparing a structured result, inline conversation processing, multi-step actions.',
		avoidWhen: 'Content-fetch (use skeleton) or measurable completion (use determinate progress).',
		placement: 'Inline conversation thread, compact processing rows, temporary working states, Mainframe surfaces.',
		states: 'Active (rays pulse, ring breathes, focus scans), reduced-motion fallback.',
		responsive: 'Fixed pixel size via the scale control; composition spacing adapts with the surrounding context.',
		a11y: 'Mark is aria-hidden; the visible label carries the meaning.',
		note: 'Scale and context are auditioned as controls — the motion concept itself stays singular.'
	},
	{
		id: 'LOAD-06',
		name: 'Determinate progress',
		character: 'Utility',
		family: 'loading',
		candidate: LOAD06,
		thesis: 'A determinate progress specimen — track, filled portion and live percentage — only for work with measurable completion.',
		purpose: 'Make the Loading taxonomy concrete: when completion can be measured, show it. Upload, download, import/export and multi-step operations.',
		useWhen: 'Uploads, downloads, import/export, processing N of M records, multi-step operations with known completion.',
		avoidWhen: 'Unknown-length processing (use YrkaWorking) or content-fetch (use skeleton) — never mix the three.',
		placement: 'Task rows, modal/panel bodies, file transfer surfaces.',
		states: '0%, intermediate (35%/70%), complete/success, disabled/indeterminate not applicable.',
		responsive: 'Full width of its container; readout stays beside the bar at 320px.',
		a11y: 'role=progressbar with aria-valuenow/min/max, live percentage text.',
		note: 'Not another spinner — a measurable progress bar. The ID range 02–05 is retired; 06 is the next stable id. Promoted result evolved into the production Progress component (merged with the Progress bar; pending icon configurable, swaps to a check when complete).'
	},
	{
		id: 'LOAD-07',
		name: 'Timer — hourglass sand loop',
		character: 'Utility',
		family: 'loading',
		candidate: LOAD07,
		thesis: 'An hourglass with animated sand drain and 180° flip — an indeterminate waiting indicator with more visual interest than a spinner, built as a pure CSS loop.',
		purpose: 'A lightweight, loopable timer/waiting-state indicator for idle or processing contexts where a spinner feels generic.',
		useWhen: 'Waiting states, idle placeholders, long-running operations without measurable completion (alternative to YrkaWorking when a calmer tone is needed).',
		avoidWhen: 'Measurable completion (use LOAD-06 determinate progress) or branded processing (use YrkaWorking).',
		placement: 'Inline conversation, loading placeholders, empty-state centres.',
		states: 'Active (sand drains, icon flips), reduced-motion (subtle opacity pulse).',
		responsive: 'Size prop (sm/md/lg); fixed pixel sizes.',
		a11y: 'SVG is aria-hidden; pair with a visible label or role=status in the consuming component.',
		note: 'Pure CSS animation — no JS runtime. Sand paths are filled approximations of the Lucide Hourglass bulb geometry.'
	},
	{
		id: 'BTN-01',
		name: 'Core action buttons',
		character: 'Core',
		family: 'buttons',
		candidate: BTN01,
		demo: ButtonsDemo,
		demoProps: { button: BTN01, variants: ['primary', 'secondary', 'danger', 'ghost', 'subtle'] },
		thesis: 'Primary → secondary → danger → ghost/subtle is one prominence continuum on a single core button, not separate designs.',
		purpose: 'The full prominence ladder of action buttons with complete state coverage, absorbing the retired quiet/ghost candidate.',
		useWhen: 'The dominant actions of a surface — confirm, cancel, destructive — plus low-emphasis ghost/subtle and icon-only utilities.',
		avoidWhen: 'Repeated small utility actions in dense toolbars (prefer BTN-03).',
		placement: 'Forms, workflows, dialogs, page-level actions; toolbars and headers for the quieter variants.',
		states: 'Default, hover, focus-visible, active, disabled, busy, icon-only.',
		responsive: 'Block at mobile where the action deserves full width; auto width in dialogs; icon-only buttons keep a 44px target.',
		a11y: 'Native button semantics, aria-busy on busy, focus-visible ring, disabled semantics, aria-label on icon-only.',
		note: 'Busy uses a restrained inline spinner for momentary work; long operations hand off to YrkaWorking.'
	},
	{
		id: 'BTN-03',
		name: 'Dense action buttons',
		character: 'Dense',
		family: 'buttons',
		candidate: BTN03,
		demo: ButtonsDemo,
		demoProps: { button: BTN03, variants: ['primary', 'secondary', 'danger', 'ghost'], dense: true },
		thesis: 'A compact 4px-radius button for table toolbars and inline rows where the height budget is tight.',
		purpose: 'A smaller-button variant reserved for genuinely tight toolbars.',
		useWhen: 'Table toolbars, inline row actions, dense filter bars.',
		avoidWhen: 'Primary page-level actions that deserve full-size presence.',
		placement: 'Table toolbars, inline rows, dense surfaces.',
		states: 'Default, hover, focus-visible, active, disabled, busy.',
		responsive: 'Wraps within toolbar rows; icon-only dense buttons keep a reasonable 32px target for mouse contexts.',
		a11y: 'Focus-visible ring, disabled semantics, aria-busy on busy.',
		note: 'The deliberate trade-off with 44px targets is documented: use only where the row budget requires it.'
	},
	{
		id: 'TOAST-01',
		name: 'Sharp utility notification',
		character: 'Utility',
		family: 'notifications',
		candidate: TOAST01,
		demo: ToastDemo,
		demoProps: { toast: TOAST01 },
		thesis: 'A square-cornered, thin-bar notification on a neutral surface with compact typography — quiet enough to recede.',
		purpose: 'The most restrained toast treatment for frequent, short confirmations.',
		useWhen: 'Frequent, short confirmations that should recede after their moment.',
		avoidWhen: 'Errors that must be noticed (prefer the outlined treatment or an inline error).',
		placement: 'Transient top/right edge, floating stack.',
		states: 'Present, dismissible, action, all five semantic tones.',
		responsive: 'Full-width (max ~24rem) at mobile; pinned to the edge on desktop.',
		a11y: 'role=status, aria-live polite, dismiss button labelled.',
		note: 'No rounded-lg, no heavy shadow — square, thin, quiet.'
	},
	{
		id: 'TOAST-02',
		name: '4px outlined notification',
		character: 'Structured',
		family: 'notifications',
		candidate: TOAST02,
		demo: ToastDemo,
		demoProps: { toast: TOAST02 },
		thesis: 'A 4px-radius outlined notification with a tinted icon chip and a thin semantic border.',
		purpose: 'A slightly more structured toast for confirmations, updates and warnings that need a little presence.',
		useWhen: 'Notifications that need a little more structure — confirmations, updates, warnings.',
		avoidWhen: 'Very frequent micro-feedback where the border would add noise.',
		placement: 'Transient top/right edge.',
		states: 'Present, dismissible, action, all five semantic tones.',
		responsive: 'Readable at 320px; max width on desktop.',
		a11y: 'role=status, labelled dismiss, semantic colour supported by text.',
		note: 'Uses the semantic border tokens — no new colours.'
	},
	{
		id: 'TOAST-03',
		name: 'Compact semantic edge notification',
		character: 'Compact',
		family: 'notifications',
		candidate: TOAST03,
		demo: ToastDemo,
		demoProps: { toast: TOAST03 },
		thesis: 'A compact single-line notification with a tinted background and a semantic edge bar — the smallest toast footprint.',
		purpose: 'The most space-efficient toast for frequent status changes.',
		useWhen: 'Frequent status changes, compact system messages, rows that must not grow.',
		avoidWhen: 'Multi-line messages that need room to breathe.',
		placement: 'Transient top/right edge, compact stacks.',
		states: 'Present, dismissible, all five semantic tones.',
		responsive: 'Single line at 320px with truncation; full message on hover/title.',
		a11y: 'role=status, labelled dismiss, sr-only description for truncated copy.',
		note: 'The most space-efficient toast in the family.'
	},
	{
		id: 'ERR-01',
		name: 'Field error',
		character: 'Field',
		family: 'errors',
		candidate: ERR01,
		thesis: 'An error bound directly to a form control: danger border, danger message, aria-invalid and described-by wiring.',
		purpose: 'Validation feedback tied to the exact control it concerns.',
		useWhen: 'Form validation — invalid, incomplete or conflicting input.',
		avoidWhen: 'Errors about the whole form or a whole section (use ERR-02) or failed operations (ERR-03).',
		placement: 'Directly beneath the field it concerns.',
		states: 'Default, error with message, valid after correction.',
		responsive: 'Message wraps under the field at every width.',
		a11y: 'aria-invalid on the input, message linked via aria-describedby, label association intact.',
		note: 'The error message is real text — colour is support, never the only cue.'
	},
	{
		id: 'ERR-02',
		name: 'Inline / section error — surface property',
		character: 'Section',
		family: 'errors',
		candidate: ERR02,
		thesis: 'An inline alert band inside a content region with a surface property (filled vs outlined) absorbing the retired ERR-05 treatment.',
		purpose: 'A section error with retry and dismiss; the filled/outlined surface is a property, not a separate candidate.',
		useWhen: 'A feed, table or panel failed to load or sync.',
		avoidWhen: 'Single-field validation (ERR-01) or a full page failure (ERR-04).',
		placement: 'Top of the affected content region.',
		states: 'Present, retrying, dismissed; filled or outlined surface.',
		responsive: 'Full width within the region; wraps text.',
		a11y: 'role=alert, labelled retry, labelled dismiss.',
		note: 'Stays in place — it does not float away like a toast.'
	},
	{
		id: 'ERR-03',
		name: 'Transaction / action error',
		character: 'Transaction',
		family: 'errors',
		candidate: ERR03,
		thesis: 'A result surface for a failed operation with a clear summary and recovery actions (retry / alternative).',
		purpose: 'The recovery surface after a payment, booking or request fails.',
		useWhen: 'A payment, booking or request failed and the user needs to recover.',
		avoidWhen: 'Passive section failures (ERR-02) or validation (ERR-01).',
		placement: 'The workflow result surface where the operation ran.',
		states: 'Failed, retrying.',
		responsive: 'Actions stack at 320px.',
		a11y: 'role=alert, real buttons with labels, reference shown as text.',
		note: 'Tells the user what happened, that nothing was lost, and what to do next.'
	},
	{
		id: 'ERR-04',
		name: 'Page / content error',
		character: 'Page',
		family: 'errors',
		candidate: ERR04,
		thesis: 'A full page/content error with recovery actions when a larger resource could not load.',
		purpose: 'The calm, complete version of an error — not a giant red block.',
		useWhen: 'A page, module or large content area could not be reached.',
		avoidWhen: 'Small failures that fit an inline band (ERR-02).',
		placement: 'The entire failed page or module surface.',
		states: 'Present, retry/back actions.',
		responsive: 'Centred column that fits 320px.',
		a11y: 'Role and heading hierarchy, labelled recovery buttons.'
	},
	{
		id: 'ERR-05',
		name: 'Not-found / 404 page',
		character: 'NotFound',
		family: 'errors',
		candidate: ERR05,
		thesis: 'A page-not-found state reusing the YrkaWorking bulb mark in a dimmed/unlit treatment, signalling absence rather than processing.',
		purpose: 'The destination does not exist — a calm dead-end with a single recovery action.',
		useWhen: 'A route or URL does not resolve to any known page.',
		avoidWhen: 'A page that exists but failed to load (ERR-04).',
		placement: 'The entire viewport surface for the unresolved route.',
		states: 'Present with home action.',
		responsive: 'Centred column that fits 320px.',
		a11y: 'Heading hierarchy, labelled primary action button.'
	},
	{
		id: 'EMPTY-01',
		name: 'Tiny table/list empty state',
		character: 'Compact',
		family: 'empty',
		candidate: EMPTY01,
		thesis: 'A single-row empty state for tables and lists that only need a whisper of explanation.',
		purpose: 'The smallest, quietest empty state — proportional to the space it fills.',
		useWhen: 'Empty table bodies, empty lists, filters with nothing to show.',
		avoidWhen: 'Whole pages or modules (use EMPTY-02/04).',
		placement: 'Inside the table/list container.',
		states: 'Present, action (clear filter).',
		responsive: 'Single row that wraps at 320px.',
		a11y: 'Text content is plain text; action is a real button.',
		note: 'Proportional to the space — no giant illustration in a small table.'
	},
	{
		id: 'EMPTY-02',
		name: 'Standard Mainframe empty state — action property',
		character: 'Standard',
		family: 'empty',
		candidate: EMPTY02,
		thesis: 'A centred empty state whose optional primary action is a property — quiet by default, action only when there is a clear next step.',
		purpose: 'The standard module empty state, absorbing the retired recovery-action candidate as an optional action.',
		useWhen: 'Empty modules, mainframe sections, records that have not started; first-record moments when an action is supplied.',
		avoidWhen: 'Empty tables (EMPTY-01) or no-results outcomes (EMPTY-04).',
		placement: 'Centre of the module/mainframe surface.',
		states: 'Present; optional primary action with hover/focus.',
		responsive: 'Centred column that fits 320px; action stays prominent.',
		a11y: 'Heading hierarchy; description as supporting text; labelled action button.',
		note: 'Quiet by default — action only when there is a clear next step.'
	},
	{
		id: 'EMPTY-04',
		name: 'Search / filter no-results',
		character: 'Search',
		family: 'empty',
		candidate: EMPTY04,
		thesis: 'A no-results state that names the query, suggests what to try and offers a clear-filters escape.',
		purpose: 'The search outcome state — always distinguishes “nothing exists” from “nothing matches your filter”.',
		useWhen: 'Search and filter outcomes with zero matches.',
		avoidWhen: 'Genuinely empty datasets (EMPTY-02).',
		placement: 'Inside the results region below the search field.',
		states: 'Present, filters cleared.',
		responsive: 'Centred column that fits 320px.',
		a11y: 'Query shown as text; clear action is a real button.',
		note: 'Always distinguishes “nothing exists” from “nothing matches your filter”.'
	},
	{
		id: 'PILL-01',
		name: 'Count badge',
		character: 'Utility',
		family: 'pills',
		candidate: PILL01,
		demo: PillsDemo,
		demoProps: { variant: 'count' },
		thesis: 'A numeric count or notification badge, capped at “99+”, that centres itself beside text.',
		purpose: 'The count badge for unread counts and numeric annotations.',
		useWhen: 'Unread counts, notification totals, numeric annotations.',
		avoidWhen: 'Words or statuses (use PILL-02) or removable filters (PILL-03).',
		placement: 'Adjacent to the text or icon it annotates; text + pill rows use visual centre alignment.',
		states: 'Subtle/solid, all six tones, overflow cap.',
		responsive: 'Fixed compact size; aligns to neighbouring text at any width.',
		a11y: 'aria-hidden when decorative alongside visible text; labelled when alone.',
		note: 'The pill owns its centring; the row centres the pill relative to the text.'
	},
	{
		id: 'PILL-02',
		name: 'Semantic status pill',
		character: 'Status',
		family: 'pills',
		candidate: PILL02,
		demo: PillsDemo,
		demoProps: { variant: 'status' },
		thesis: 'A 4px-radius status pill where the word is the primary cue and the tinted colour supports it.',
		purpose: 'The status pill for record states and classifications.',
		useWhen: 'Record statuses, states and classifications in tables and lists.',
		avoidWhen: 'Numeric counts (PILL-01) or interactive filters (PILL-03).',
		placement: 'Rows, tables, list items; text + pill rows align by visual centre.',
		states: 'All semantic tones, two sizes.',
		responsive: 'Compact; fits dense table rows at 320px.',
		a11y: 'Plain text content; colour is never the only cue.',
		note: 'No decorative dots — the word carries the meaning.'
	},
	{
		id: 'PILL-03',
		name: 'Tag & filter chip',
		character: 'Utility',
		family: 'pills',
		candidate: PILL03,
		demo: PillsDemo,
		demoProps: { variant: 'tag' },
		thesis: 'Removable tags on items and selectable filter chips with aria-pressed semantics.',
		purpose: 'The removable-label and filter-chip treatment.',
		useWhen: 'Categorising items with removable labels (tags) or toggling filter conditions (chips).',
		avoidWhen: 'Static statuses (PILL-02) or counts (PILL-01).',
		placement: 'On item surfaces, filter bars, search result tags.',
		states: 'Tag (removable), chip (selectable, removable), disabled.',
		responsive: 'Wrap freely in filter bars at every width.',
		a11y: 'Chips use role=checkbox + aria-checked; removals announce; focus-visible ring.',
		note: 'Tag and chip are related but not interchangeable.'
	},
	{
		id: 'TAB-01',
		name: 'Flat underline tabs — density property',
		character: 'Flat',
		family: 'tabs',
		candidate: TAB01,
		demo: TabsDemo,
		demoProps: { tabs: TAB01, densityControl: true },
		thesis: 'The flat underline tab bar with standard/compact density as a property — the retired compact candidate lives here now.',
		purpose: 'The established underline tab bar for peer sub-sections of one context.',
		useWhen: 'Overview / Activity / Settings-style sections that share a page.',
		avoidWhen: 'Primary product navigation or tiny switchers (use TAB-03).',
		placement: 'Top of the page/context they divide, on the page surface.',
		states: 'Active (accent underline), hover, focus, disabled; standard or compact density.',
		responsive: 'Scrolls horizontally on narrow viewports; underline stays anchored to the container.',
		a11y: 'role=tablist/tab, roving tabindex, arrow-key navigation, aria-selected.',
		note: 'The benchmark the other tab treatments are judged against.'
	},
	{
		id: 'TAB-03',
		name: 'Contained content switcher',
		character: 'Utility',
		family: 'tabs',
		candidate: TAB03,
		demo: TabsDemo,
		demoProps: { tabs: TAB03 },
		thesis: 'A contained segmented switcher where the active option is a raised card inside a recessed track.',
		purpose: 'A contained switcher for view modes and toolbars.',
		useWhen: 'View-mode switching (list/table/grid), toolbars, small groups of options.',
		avoidWhen: 'Page-level sections (prefer underline tabs) — the contained style reads as a control, not navigation.',
		placement: 'Toolbars, filter bars, view switchers.',
		states: 'Active (elevated card), hover, focus, disabled.',
		responsive: 'Wraps or scrolls in tight toolbars at 320px.',
		a11y: 'tablist/tab semantics with roving tabindex and arrows.',
		note: 'Only where a contained control is genuinely appropriate — not a default tab treatment.'
	},
	{
		id: 'DATA-01',
		name: 'Sortable, selectable, expandable table',
		character: 'Data-heavy',
		family: 'data',
		candidate: DATA01,
		thesis: 'A real data table with a filter toolbar, sortable amount column, row selection, and expandable detail rows.',
		purpose: 'The full transactional table treatment for dense data.',
		useWhen: 'Dense transactional data that benefits from columns — transactions, records, logs.',
		avoidWhen: 'Simple lists (DATA-02) or anything with fewer than three meaningful columns.',
		placement: 'Mainframe content surfaces.',
		states: 'Filtering, sorting, row selected, expanded, empty, hover, focus.',
		responsive: 'Stays a table on mobile and scrolls horizontally inside its own viewport — never converted to cards.',
		a11y: 'Real table semantics, labelled sort buttons, labelled checkboxes, aria-expanded on detail rows.',
		note: 'No decorative status dots — status is a text pill.'
	},
	{
		id: 'DATA-02',
		name: 'Structured / contained list',
		character: 'Structured',
		family: 'data',
		candidate: DATA02,
		thesis: 'A keyboard-navigable contained list with monogram tiles, metadata and trailing state.',
		purpose: 'The list treatment for beneficiaries, contacts, entities and options.',
		useWhen: 'Beneficiaries, contacts, entities, options — anything best scanned as a list.',
		avoidWhen: 'Multi-column data (DATA-01).',
		placement: 'Contained panels, drawer bodies, list surfaces.',
		states: 'Selected, hover, focus, favourite.',
		responsive: 'Single column at 320px; rows fill the container at larger widths.',
		a11y: 'listbox/listoption semantics, arrow navigation, aria-selected, focus management.',
		note: 'Rows are full-height buttons — no fragile link-styled text.'
	},
	{
		id: 'DATA-03',
		name: 'Table states + pagination',
		character: 'Data-heavy',
		family: 'data',
		candidate: DATA03,
		thesis: 'A table surface demonstrating data, loading, empty and error states plus a page-number pagination bar.',
		purpose: 'A state-behaviour specimen for any data region before build-out.',
		useWhen: 'Any data region that needs its states defined before build-out.',
		avoidWhen: 'A final component — this is a state-behaviour specimen.',
		placement: 'Mainframe content surfaces.',
		states: 'Data, loading (skeleton), empty, error + retry; paginated.',
		responsive: 'Table scrolls horizontally at mobile; pagination wraps.',
		a11y: 'Table semantics, pagination nav with aria-current, labelled pager buttons.',
		note: 'Pagination is navigation — see NAV-02 for the full pattern.'
	},
	{
		id: 'DATA-04',
		name: 'Key/value + middle truncation',
		character: 'Data-heavy',
		family: 'data',
		candidate: DATA04,
		thesis: 'Label/value detail rows for refs, URLs and IDs, with middle truncation preserving a readable head and tail.',
		purpose: 'The reusable metadata/detail-row treatment for long identifiers that must never break the layout width.',
		useWhen: 'Transaction references, payment links, account/deployment IDs, session tokens — any long identifier shown as metadata.',
		avoidWhen: 'Human names or short values (no truncation needed) or anything that must be fully visible inline.',
		placement: 'Record detail panels, expanded rows, drawer bodies, audit surfaces.',
		states: 'Default, copied confirmation, hover (full value via title).',
		responsive: 'Label/value stay on one row with truncation at 320px — the row never overflows.',
		a11y: 'dl/dt/dd structure; copy button is a labelled button.',
		note: 'Middle truncation keeps both ends scannable — head identifies the type, tail identifies the record.'
	},
	{
		id: 'OVL-01',
		name: 'Dialog',
		character: 'Dialog',
		family: 'overlays',
		candidate: OVL01,
		thesis: 'A modal dialog with focus trap, Escape-to-close and backdrop; a bottom sheet on narrow frames, centred on wide.',
		purpose: 'The focused-decision overlay for actions the user must complete before continuing.',
		useWhen: 'A focused decision the user must complete before continuing.',
		avoidWhen: 'Non-critical extras (use a toggletip/menu) or large flows (use a sheet or page).',
		placement: 'Centred on desktop, bottom sheet on mobile.',
		states: 'Open, closing, footer actions, backdrop.',
		responsive: 'Wide = centred card; narrow = bottom sheet — the same content repositions.',
		a11y: 'role=dialog + aria-modal, focus trap, Escape, focus returns to trigger.',
		note: 'Modal is a decision tool — not the universal answer to every overlay need.'
	},
	{
		id: 'OVL-02',
		name: 'Sheet',
		character: 'Sheet',
		family: 'overlays',
		candidate: OVL02,
		thesis: 'A side/bottom sheet for secondary surfaces that need more room than a dialog and less than a page.',
		purpose: 'The panel overlay for filters and extended secondary tasks.',
		useWhen: 'Filters, secondary panels, extended tasks that do not block the main flow.',
		avoidWhen: 'Quick confirmations (dialog) or tiny popups (menu/tooltip).',
		placement: 'Right edge on desktop; bottom sheet on narrow frames.',
		states: 'Open, closing, body scroll, footer action.',
		responsive: 'Right side sheet at wide widths; bottom sheet at narrow — reachable and tappable.',
		a11y: 'role=dialog + aria-modal, focus trap, Escape, labelled close.',
		note: 'Mobile behaviour matters: desktop popovers often become sheets on phones.'
	},
	{
		id: 'OVL-03',
		name: 'Menu (popover / overflow)',
		character: 'Menu',
		family: 'overlays',
		candidate: OVL03,
		thesis: 'A keyboard-complete popover/overflow menu with icons, separators, disabled items and full focus management.',
		purpose: 'The hidden-actions overlay behind a trigger.',
		useWhen: 'A set of actions hidden behind a trigger — overflow, row actions, context actions.',
		avoidWhen: 'Navigation between pages (use navigation) or instant effects (use buttons).',
		placement: 'Anchored to its trigger; aligned to the edge in tight frames.',
		states: 'Closed, open, item hover/focus, disabled, danger item.',
		responsive: 'Width-constrained to the menu; fits 320px frames.',
		a11y: 'aria-haspopup=menu, aria-expanded, role=menu/menuitem, arrow/home/end/escape, click-away close.',
		note: 'The overflow (⋯) trigger is the same component as the labelled trigger. Orientation trial resolved: vertical is the approved row-actions trigger (production Table rowActions); horizontal remains the default.'
	},
	{
		id: 'OVL-04',
		name: 'Tooltip + toggletip',
		character: 'Disclosure',
		family: 'overlays',
		candidate: OVL04,
		thesis: 'A hover/focus tooltip for brief hints and a click-to-toggle toggletip for richer inline explanations.',
		purpose: 'The hint/disclosure overlay pair with different dismissal rules.',
		useWhen: 'Tooltip — short, non-critical hints. Toggletip — explanations that must stay open until dismissed.',
		avoidWhen: 'Critical instructions (inline text) or actions (menu).',
		placement: 'Anchored to the referenced control; tooltip above, toggletip above/below.',
		states: 'Tooltip hover/focus; toggletip open/closed with Escape.',
		responsive: 'Tooltips hidden on coarse pointers; toggletip works on touch.',
		a11y: 'Tooltip via focus/hover; toggletip with aria-expanded, Escape close, click-away.',
		note: 'They are different patterns with different dismissal rules — not interchangeable.'
	},
	{
		id: 'OVL-05',
		name: 'Destructive confirmation dialog',
		character: 'Danger',
		family: 'overlays',
		candidate: OVL05,
		stage: { kind: 'standard', defaultViewport: 'desktop', columns: 1, maxWidth: 640, height: 520, centered: true },
		thesis: 'A destructive modal with a danger callout and typed confirmation — the destructive action stays disabled until the user types the word.',
		purpose: 'The high-risk confirmation pattern for irreversible actions — delete, remove, revoke — where the consequence is stated clearly.',
		useWhen: 'Irreversible actions with real consequences; delete/remove/revoke where a mistake is costly.',
		avoidWhen: 'Ordinary confirmations (use OVL-01) — friction is the point only when the action truly is.',
		placement: 'Centred on desktop, bottom sheet on narrow frames.',
		states: 'Open, typed confirmation matched/unmatched, disabled destructive CTA, cancel, confirmed.',
		responsive: 'Same positioning behaviour as OVL-01; the confirmation input reflows to one column at 320px.',
		a11y: 'role=alertdialog, danger callout, labelled input, disabled semantics until confirmed, focus trap, Escape.',
		note: 'A distinct pattern, not a red-coloured OVL-01: consequence, callout and typed confirmation make it irreversible by design.'
	},
	{
		id: 'OVL-06',
		name: 'Bottom sheet (mobile)',
		character: 'Sheet',
		family: 'overlays',
		candidate: OVL06,
		stage: { kind: 'phone', defaultViewport: 'desktop', columns: 1, maxWidth: 375, height: 560 },
		thesis: 'A dedicated mobile bottom sheet in a phone-sized specimen — drag handle, rounded top, safe-area padding and bottom-anchored actions.',
		purpose: 'The mobile-native contextual surface for a focused choice or short task attached to the current screen.',
		useWhen: 'Mobile-first contextual work — a focused choice, a short task — where the sheet emerges from the thumb zone.',
		avoidWhen: 'Desktop contexts (use the right-side sheet OVL-02) or anything that needs a centred decision (use a dialog).',
		placement: 'Emerges from the bottom edge, in a phone-sized specimen.',
		states: 'Closed, open, selection, submit enabled, submitted confirmation.',
		responsive: 'Demonstrated inside a 375px phone frame; respects the bottom safe area.',
		a11y: 'role=dialog + aria-modal, labelled close, focus moved into the sheet, Escape.',
		note: 'Not the desktop sheet moved down — a separate mobile pattern with its own anatomy.'
	},
	{
		id: 'NAV-01',
		name: 'Breadcrumb + back navigation',
		character: 'Utility',
		family: 'navigation',
		candidate: NAV01,
		thesis: 'A breadcrumb trail with aria-current on the current page, plus a back-navigation affordance for hierarchical flows.',
		purpose: 'The position-and-return navigation treatment for deep surfaces.',
		useWhen: 'Deep, hierarchical surfaces where position must be shown; flows that return to a parent.',
		avoidWhen: 'Flat single-level pages with no hierarchy.',
		placement: 'Top of the content surface, above the page title.',
		states: 'Trail, current page, back action.',
		responsive: 'Truncates long labels; wraps at 320px.',
		a11y: 'nav aria-label, breadcrumb list semantics, aria-current=page, labelled back button.',
		note: 'Back navigation is contextual — see also the shared BackNavigation component.'
	},
	{
		id: 'NAV-02',
		name: 'Pagination navigation',
		character: 'Utility',
		family: 'navigation',
		candidate: NAV02,
		thesis: 'A page-number pagination bar with prev/next, ellipsis for long ranges and aria-current on the active page.',
		purpose: 'The page-number pager for long result sets.',
		useWhen: 'Long result sets split across pages.',
		avoidWhen: 'Short lists that fit one page or endless feeds (use load-more/scroll).',
		placement: 'Below the data region it pages.',
		states: 'Active page, hover, focus, disabled first/last.',
		responsive: 'Wraps at 320px; keeps the current page in reach.',
		a11y: 'nav aria-label, aria-current=page, labelled prev/next buttons.',
		note: 'Pagination is navigation — a pattern, not a table detail.'
	},
	{
		id: 'STP-01',
		name: 'Step / progress indicator',
		character: 'Utility',
		family: 'steps',
		candidate: STP01,
		thesis: 'A single horizontal progress track under a "Step N: title" row — progress is derived from the current step, never decorative nodes.',
		purpose: 'The step header for multi-step forms and wizards: where the user is, and how far through they are, in one quiet row.',
		useWhen: 'Multi-step forms and wizards with a known number of steps — registration, onboarding, applications.',
		avoidWhen: 'Indeterminate processing (use YrkaWorking) or content loading (use a skeleton); do not mix with the Loading taxonomy.',
		placement: 'The top of the step content, directly above the form.',
		states: 'Intermediate step, final step (Complete status), full-width track.',
		responsive: 'Title wraps naturally on narrow widths; the track stays full available width; the status sits inline when space allows.',
		a11y: 'role=progressbar with aria-valuenow/min/max; step number and title are real text; Complete is semantic text, not colour alone.',
		note: 'Progress = (current step ÷ total steps); the final step reads Complete. No numbered circles, checkmarks or connector lines.'
	},
	{
		id: 'MG-01',
		name: 'Editorial masonry',
		character: 'Editorial',
		family: 'masonry',
		candidate: MG01,
		thesis: 'Image-first masonry cards with title and meta set below the image — the quiet editorial default for discovery walls.',
		purpose: 'A content-discovery masonry for galleries, Hall of Fame archives and featured stories where each image leads and its label follows.',
		useWhen: 'Image-heavy discovery: galleries, Hall of Fame, featured stories, media collections, event/photo sets.',
		avoidWhen: 'Strictly linear scan order (prefer a list/table) or when text must be visible without scrolling past imagery.',
		placement: 'Discovery surfaces, archive pages, media/editorial grids.',
		states: 'Content, loading (card-shaped skeletons).',
		responsive: 'One column on mobile, two on tablet, three on desktop; cards keep a 4px/8px radius and disciplined gutters.',
		a11y: 'Real image alt text, heading hierarchy, decorative meta is plain text; skeletons are aria-hidden.',
		note: 'Aspect ratios come from a small ladder so the wall reads structured, not Pinterest-random.'
	},
	{
		id: 'MG-02',
		name: 'Overlay masonry',
		character: 'Editorial',
		family: 'masonry',
		candidate: MG02,
		thesis: 'Image-dominant masonry cards whose title and meta sit on a restrained bottom scrim over the image.',
		purpose: 'A more expressive discovery wall where the image fills the card and the text lives in a subtle gradient overlay.',
		useWhen: 'Higher-profile discovery — editorial features, showcases — where imagery should dominate.',
		avoidWhen: 'Guaranteed-contrast requirements or dense, quiet lists (prefer MG-01).',
		placement: 'Editorial grids, Hall of Fame, showcase surfaces.',
		states: 'Content, loading (image + overlay-line skeletons).',
		responsive: 'Same 1/2/3-column flow as MG-01; overlay text reflows within its inset padding.',
		a11y: 'Text contrast assured by the scrim; image alt is descriptive; overlay text is real, not baked into the image.',
		note: 'The scrim reuses the established overlay-card language (see CARD-04), not a new gradient.'
	},
	{
		id: 'MG-03',
		name: 'Mixed-content masonry',
		character: 'Structured',
		family: 'masonry',
		candidate: MG03,
		thesis: 'One masonry wall that mixes image cards, text cards, quote cards and stat cards without breaking the rhythm.',
		purpose: 'A discovery wall for surfaces that mix media with editorial, quotation and metric content in a single flow.',
		useWhen: 'Mixed discovery — media + essays + quotes + metrics together (news hubs, impact/archive pages).',
		avoidWhen: 'A single uniform content type (prefer MG-01/02) or data that must be compared row-by-row (prefer a table).',
		placement: 'News hubs, impact and archive pages, mixed editorial surfaces.',
		states: 'Content, loading (per-card skeletons matching each card type).',
		responsive: 'Card types share one gutter and radius ladder; quote/stat cards keep their identity at every width.',
		a11y: 'Each card type carries its own semantics; quotes are text, stats are labelled text, images have alt.',
		note: 'Stat values stay clearly factual — no fabricated metrics in the fixture.'
	},
	{
		id: 'FB-01',
		name: 'Inline feedback strip',
		character: 'Compact',
		family: 'feedback',
		candidate: FB01,
		thesis: 'A compact inline row — react, comment, share, save — with icon, label and count on each action.',
		purpose: 'The default engagement strip for content surfaces: lightweight, legible counts, native SIDA styling.',
		useWhen: 'News, notices, event posts, stories and media cards that need a small engagement row.',
		avoidWhen: 'Action-dense surfaces (prefer a menu) or when only a single reaction matters (prefer FB-04).',
		placement: 'Beneath content, separated by a hairline.',
		states: 'Reacted/unreacted, count, saved/unsaved, reaction picker open.',
		responsive: 'Actions wrap on narrow widths; counts stay beside their icons; touch targets ≥44px.',
		a11y: 'Reaction trigger has aria-haspopup/expanded; picker is a menu with menuitemradio; Save uses aria-pressed; counts are text.',
		note: 'The reaction picker uses lucide icons and token colours — never emoji.'
	},
	{
		id: 'FB-02',
		name: 'Minimal icon + count strip',
		character: 'Minimal',
		family: 'feedback',
		candidate: FB02,
		thesis: 'The tightest engagement strip — icon and count only, no labels, denser spacing.',
		purpose: 'A lighter, quieter engagement row for surfaces where space or visual calm is the priority.',
		useWhen: 'Dense feeds, compact cards, secondary content where labels would add noise.',
		avoidWhen: 'First-time users who need labelled actions (prefer FB-01), or touch-first surfaces needing explicit wording.',
		placement: 'Compact cards, dense feeds, secondary content rows.',
		states: 'Reacted/unreacted, count, saved/unsaved.',
		responsive: 'Icons + counts stay on one line; counts truncate under pressure; the reaction trigger is labelled for screen readers.',
		a11y: 'Icon-only triggers carry aria-labels; Save is aria-pressed; the reaction trigger announces label + count.',
		note: 'Icon-only here is deliberate and labelled — not an accessibility trade-off.'
	},
	{
		id: 'FB-03',
		name: 'Editorial engagement strip',
		character: 'Editorial',
		family: 'feedback',
		candidate: FB03,
		thesis: 'A roomier engagement row for articles and long-form posts, with labels, counts and generous spacing.',
		purpose: 'An engagement strip with the breathing room long-form and featured content deserves.',
		useWhen: 'Articles, Hall of Fame stories, long-form posts, featured editorial content.',
		avoidWhen: 'Dense feeds (prefer FB-02) or compact cards (prefer FB-01).',
		placement: 'Beneath article/post bodies and featured story cards.',
		states: 'Reacted/unreacted, count, saved/unsaved, reaction picker open.',
		responsive: 'Wraps to a second line on narrow widths; larger touch targets remain.',
		a11y: 'Same menu semantics as FB-01; larger type keeps counts and labels readable.',
		note: 'More space, same discipline — not a heavier component.'
	},
	{
		id: 'FB-04',
		name: 'Reaction-first strip',
		character: 'Expressive',
		family: 'feedback',
		candidate: FB04,
		thesis: 'A prominent primary reaction trigger (filled accent) with compact icon-only secondary actions beside it.',
		purpose: 'When the reaction is the single most important action and everything else is secondary.',
		useWhen: 'Event posts, launch announcements, or any surface where the reaction should lead.',
		avoidWhen: 'Balanced engagement where comment/share deserve equal weight (prefer FB-01).',
		placement: 'Beneath event/media posts and announcements.',
		states: 'Reacted (accent-subtle)/unreacted (filled accent), saved/unsaved, reaction picker open.',
		responsive: 'Primary trigger stays prominent; secondary icon-only actions keep a 44px target.',
		a11y: 'Primary trigger announces label + count; secondary icon-only actions are aria-labelled.',
		note: 'One deliberate hierarchy: reaction leads, the rest follows quietly.'
	},
	{
		id: 'MOTION-01',
		name: 'DisintegrationEffect',
		character: 'Motion',
		family: 'motion',
		candidate: MOTION01,
		thesis: 'A deleted item breaks apart into palette-coloured particles and dissolves away, then completes — deliberate, never explosive.',
		purpose: 'Make destructive actions feel tangible: the item visibly disintegrates instead of vanishing instantly.',
		useWhen: 'Confirmed deletions of cards, rows, list items, or any removed record where a short visual confirmation helps.',
		avoidWhen: 'Bulk deletes, low-stakes dismissal, or anywhere the effect would compete with the primary content.',
		placement: 'Wraps the item being deleted; particles emit from the item’s own position.',
		states: 'Idle, triggered, animating, complete, reduced motion (fade + scale).',
		responsive: 'Particles emit from the item’s current rect at any viewport size.',
		a11y: 'Reduced motion falls back to a fade + scale; the effect is aria-hidden decoration and never blocks the deletion.',
		note: 'Particles inherit the item/theme colours (palette-derived) — no hardcoded brand colours.'
	},
	{
		id: 'MOTION-02',
		name: 'CelebrationBurst',
		character: 'Motion',
		family: 'motion',
		candidate: MOTION02,
		thesis: 'A positive-milestone celebration: sparse palette confetti around the avatar, plus an anniversary mode with illuminated balloons and a member-duration banner.',
		purpose: 'Reward positive moments (birthday, milestone, achievement, account anniversary) with a light celebration that never obscures the profile.',
		useWhen: 'Positive profile/milestone moments — birthdays, anniversaries, achievements, onboarding completion, account-anniversary milestones.',
		avoidWhen: 'Routine actions, errors, or anywhere a permanent glow would linger.',
		placement: 'Confetti around a target avatar; anniversary balloons rise from the viewport bottom and stick near the top; a banner surfaces avatar, name and duration.',
		states: 'Idle, waiting (delay), triggered, celebrating, complete, reduced motion (highlight + banner only).',
		responsive: 'Confetti is sparse and anchored to the target position; balloons are viewport-anchored and non-blocking at any size.',
		a11y: 'Balloon/confetti layers are aria-hidden and pointer-events none; the anniversary banner is role=status + aria-live=polite; reduced motion shows a highlight + banner fade with no confetti or balloons.',
		note: 'The highlight is momentary, not a permanent glow; confetti and balloons use the active product/theme palette; milestone duration is host-computed (formatMemberDuration).'
	},
	{
		id: 'ID-01',
		name: 'Avatar + monogram fallback',
		character: 'Identity',
		family: 'identity',
		candidate: ID01,
		thesis: 'A circular avatar that shows the image when present and falls back to a clean monogram, across three sizes.',
		purpose: 'The person-representation component for lists, headers and threads.',
		useWhen: 'Any representation of a person or member in lists, headers and threads.',
		avoidWhen: 'Organisations or non-person entities (use a product/logo mark).',
		placement: 'Headers, lists, tables, profile rows, conversations.',
		states: 'Image, monogram fallback, sizes.',
		responsive: 'Fixed sizes that fit their row at every width.',
		a11y: 'Alt text is the person’s name; fallback initials are decorative.',
		note: 'Identity lives on the member, not on product configuration.'
	},
	{
		id: 'ID-02',
		name: 'Avatar group + profile identity row',
		character: 'Identity',
		family: 'identity',
		candidate: ID02,
		thesis: 'A stacked avatar group with an overflow count, plus a profile identity row binding avatar, name and metadata.',
		purpose: 'The shared-surfaces identity treatment for teams and workspaces.',
		useWhen: 'Teams, collaborators, shared workspaces; profile rows in headers and menus.',
		avoidWhen: 'Dense tables (a single avatar is enough) or identity that belongs to the product itself.',
		placement: 'Shared surfaces, headers, workspace listings.',
		states: 'Group overflow, row hover/focus, navigation affordance.',
		responsive: 'Group wraps; the identity row stays a single row with truncation at 320px.',
		a11y: 'Group announces member count; the row is a labelled navigation target.',
		note: 'Reuses the shared member identity concept — separate from ProductConfig.'
	},
	{
		id: 'ID-03',
		name: 'Entity rows',
		character: 'Identity',
		family: 'identity',
		candidate: ID03,
		thesis: 'A shared entity row — avatar, primary name, secondary metadata and a trailing action — for people, institutions, schools and partners.',
		purpose: 'The reusable row that binds an avatar to a primary name and secondary metadata, with room for a trailing action.',
		useWhen: 'People, institutions, schools, beneficiaries, partners, care teams — any entity listed with an action.',
		avoidWhen: 'Multi-line detail (use a card or detail panel) or dense multi-column data (use a table).',
		placement: 'Lists, drawers, search results, member and partner surfaces.',
		states: 'Default, hover, focus, navigation affordance.',
		responsive: 'Single row with truncation at 320px; avatar fixed, name and metadata truncate.',
		a11y: 'Row is a labelled navigation target; avatar alt is the entity name.',
		note: 'Composes the shared avatar (ID-01) — no new identity system.'
	},
	{
		id: 'CAR-01',
		name: 'Standalone carousel — top progress bars',
		character: 'Utility',
		family: 'carousel',
		candidate: CAR01,
		thesis: 'Carousel position is read from a segmented progress-bar row across the top of the frame — one segment per slide, filling with the autoplay loop.',
		purpose: 'The audited baseline for curated image sets: autoplay, swipe/drag, keyboard and top-bar position behind one API.',
		useWhen: 'Featured stories, curated image sets, onboarding highlights — anywhere three to six peer visuals rotate.',
		avoidWhen: 'Critical content that must all be visible at once, or single-image display (use a static frame).',
		placement: 'Hero-adjacent surfaces, feature sections, onboarding.',
		states: 'Autoplay, paused (hover/focus/drag), manual advance, single-slide (bars hidden), reduced motion (static first slide, no autoplay).',
		responsive: 'Aspect-ratio frame fills the stage column; the bar row spans the frame width at 320px.',
		a11y: 'Region/carousel plus slide-group semantics, arrow-key navigation, focus pauses the fill, reduced motion shows a static first slide with a full first segment.',
		note: 'Composes the shared carousel engine; the candidate owns only the interval control, captions and the fixed fixture content.'
	},
	{
		id: 'MARQ-01',
		name: 'Ambient marquee ticker',
		character: 'Motion',
		family: 'marquee',
		candidate: MARQ01,
		thesis: 'A continuous ambient ticker for non-critical items — motion carries the content, never the message.',
		purpose: 'The audited baseline for tickers, headline strips and partner walls: one speed, one direction, pausable, motion-safe.',
		useWhen: 'Headline strips, announcement tickers, partner/logo walls — supplementary content that may move.',
		avoidWhen: 'Critical or actionable content that must be fully readable at rest, or any feedback role (use the motion pair).',
		placement: 'Above footers, below heroes, section dividers — never inside a primary action flow.',
		states: 'Running, paused (hover/focus/manual), reduced motion (static row, no loop).',
		responsive: 'Full stage width at every viewport; items never wrap mid-loop.',
		a11y: 'Duplicate track is aria-hidden; the strip pauses on hover and focus; reduced motion shows a static row.',
		note: 'Speed and direction are audit controls, not product props — promotion would fix one behaviour.'
	}
];

const byId = new Map(candidates.map((c) => [c.id, c]));
export function candidateById(id: string): CandidateMeta | undefined {
	return byId.get(id);
}

export function candidatesForFamily(familyId: string): CandidateMeta[] {
	return candidates.filter((c) => c.family === familyId);
}

export function familyById(id: string): LabFamily | undefined {
	return families.find((f) => f.id === id);
}
