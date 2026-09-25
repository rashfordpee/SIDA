import type { Component } from 'svelte';

export interface PageDef {
	id: string;
	title: string;
	description: string;
	/** heterogeneous page component; rendered by PageRenderer with an optional
	 *  `data` prop (mock in the demo shell, live data in a real integration) */
	component: Component<any>;
}

/**
 * Live page registry. Starts EMPTY — the published package ships zero
 * product-specific pages (only `PageRenderer` + this registry mechanism).
 * This repo's demo registers its reference pages (`demo/registry.ts`);
 * consumers register their own via `registerPage`. Unregistered ids resolve
 * to `undefined` so hosts render their honest empty fallback instead of
 * another product's page.
 */
export const pageRegistry: Record<string, PageDef> = {};

export function getPageDef(id: string): PageDef | undefined {
	return pageRegistry[id];
}

/** Validate and insert a page definition into the live registry.
 *  Overwriting an existing id is allowed (documented) so HMR and tests can
 *  re-register. */
export function registerPage(def: PageDef): void {
	if (!def || typeof def.id !== 'string' || def.id.trim().length === 0) {
		throw new Error('[registerPage] def.id must be a non-empty string');
	}
	if (!def.component) {
		throw new Error(`[registerPage] def "${def.id}" must provide a component`);
	}
	pageRegistry[def.id] = def;
}