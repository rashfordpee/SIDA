import type { Component } from 'svelte';

export type LabFamilyId =
	| 'inputs'
	| 'selection'
	| 'cards'
	| 'loading'
	| 'buttons'
	| 'notifications'
	| 'errors'
	| 'empty'
	| 'pills'
	| 'tabs'
	| 'data'
	| 'overlays'
	| 'navigation'
	| 'steps'
	| 'masonry'
	| 'feedback'
	| 'motion'
	| 'identity'
	| 'carousel'
	| 'marquee';

export type LabTheme = 'light' | 'dark';
export type LabAccent = 'payique' | 'cliniqx' | 'unical' | '1school';
export type LabTone = 'research' | 'expressive';
/** The viewport the specimen is evaluated in. "desktop" = the family's own
 * comparison width; "fluid" = fill whatever column the candidate sits in. */
export type LabViewport = '320' | '375' | '768' | 'desktop' | 'fluid';

export interface LabSettings {
	theme: LabTheme;
	accent: LabAccent;
	tone: LabTone;
	viewport: LabViewport;
	/** when true, every candidate renders stacked breakpoints instead of one viewport */
	compareWidths: boolean;
}

export interface LabUi {
	query: string;
	/** the single family shown in the main workspace (no "all" mode) */
	family: LabFamilyId;
	/** candidate id to scroll to and briefly emphasise; cleared after the flash */
	focusCandidate: string | null;
}

export type LabStageKind = 'standard' | 'form' | 'card' | 'phone' | 'table';

/**
 * The Lab owns the stage. A family declares how its specimens are laid out and
 * how wide they may be — a card is never stretched to the 1200px Lab column.
 */
export interface LabStageSpec {
	kind: LabStageKind;
	/** the viewport a candidate falls back to when the global control is "desktop" */
	defaultViewport: LabViewport;
	/** comparison columns on wide Lab screens: 3 = side-by-side priority */
	columns: 1 | 2 | 3;
	/** maximum specimen width in px (the component keeps its own natural anatomy inside) */
	maxWidth?: number;
	/** minimum stage height in px so overlays and mobile frames have room */
	minHeight?: number;
	/** explicit stage height in px — used when specimens must fill a fixed
	 * viewing area (e.g. overlays above a mock context screen) */
	height?: number;
	/** internal stage padding in px so specimens get breathing room (default 16) */
	pad?: number;
	/** centre the specimen vertically in the viewing area (atomic controls) */
	centered?: boolean;
}

export type LabDocTone = 'neutral' | 'accent' | 'danger' | 'information' | 'warning' | 'success';

export interface LabDoc {
	title: string;
	tone?: LabDocTone;
	paragraphs: string[];
}

export interface LabFamily {
	id: LabFamilyId;
	label: string;
	blurb: string;
	stage: LabStageSpec;
	docs?: LabDoc[];
}

export interface CandidateMeta {
	/** stable candidate id, e.g. "IN-01". Never regenerated. */
	id: string;
	/** human-readable treatment name */
	name: string;
	/** one-line design thesis — the reason this candidate exists as a real option */
	thesis: string;
	/** character words: Minimal / Structured / Dense / Editorial / Expressive / Utility / Data-heavy */
	character: string;
	family: LabFamilyId;
	purpose: string;
	useWhen: string;
	avoidWhen: string;
	placement: string;
	states: string;
	responsive: string;
	a11y: string;
	/** the real interactive candidate component */
	candidate: Component<any>;
	/** optional showcase composing the candidate in context(s); falls back to candidate */
	demo?: Component<any>;
	/** props passed to the demo component (e.g. the candidate component reference) */
	demoProps?: Record<string, unknown>;
	/** short visual note for the expanded details */
	note?: string;
	/** per-candidate stage override — merges over the family stage spec
	 * (e.g. a phone kind for the bottom sheet) */
	stage?: Partial<LabStageSpec>;
}