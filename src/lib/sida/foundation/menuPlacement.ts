export type MenuDirection = 'down' | 'up';

export interface MenuPlacementInput {
	/** Explicit direction override. When present, auto-flip never engages. */
	direction?: MenuDirection;
	triggerTop: number;
	triggerBottom: number;
	viewportHeight: number;
	/** Natural height of the rendered panel. */
	panelHeight: number;
	/** Maximum panel height prop (internal scrolling beyond this). */
	maxHeight: number;
	gap?: number;
}

export interface MenuPlacement {
	openUp: boolean;
	maxHeight: number;
}

/**
 * Resolve the Menu panel side and max-height.
 *
 * - Explicit `direction` is respected verbatim: no measurement-based flip.
 * - Without `direction`, measure available viewport space and flip up when
 *   the panel does not fit below and there is more room above. The panel
 *   max-height is capped to the chosen side's available space so it never
 *   runs off-screen; internal scrolling handles the rest.
 */
export function resolveMenuPlacement(input: MenuPlacementInput): MenuPlacement {
	const gap = input.gap ?? 4;
	const cap = Math.max(0, input.maxHeight);
	if (input.direction !== undefined) {
		return { openUp: input.direction === 'up', maxHeight: cap };
	}
	const below = Math.max(0, input.viewportHeight - input.triggerBottom - gap);
	const above = Math.max(0, input.triggerTop - gap);
	const needed = Math.min(Math.max(0, input.panelHeight), cap);
	const openUp = below < needed && above >= below;
	const available = openUp ? above : below;
	return { openUp, maxHeight: Math.min(cap, available) };
}
