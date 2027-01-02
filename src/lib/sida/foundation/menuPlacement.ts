export type MenuDirection = 'down' | 'up';

export interface MenuPlacementInput {
	/** Explicit direction override. When present, auto-flip never engages. */
	direction?: MenuDirection;
	/** Preferred side for auto placement (default 'down'). Flips only when preferred side has no room. */
	prefer?: MenuDirection;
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

export interface MenuHorizontalInput {
	/** Preferred alignment relative to the trigger. */
	align: 'left' | 'right' | 'center';
	triggerLeft: number;
	triggerRight: number;
	viewportWidth: number;
	/** Preferred panel width before viewport narrowing. */
	panelWidth: number;
	/** Keep the requested width and clamp only the position, even on narrow viewports. */
	preserveWidth?: boolean;
	/** Minimum space kept at each viewport edge. Defaults to 8px. */
	margin?: number;
}

export interface MenuHorizontalPlacement {
	left: number;
	width: number;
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
	const preferUp = input.prefer === 'up';
	const openUp = preferUp ? above >= needed || above >= below : below < needed && above >= below;
	const available = openUp ? above : below;
	return { openUp, maxHeight: Math.min(cap, available) };
}

/**
 * Resolve the Menu panel's horizontal position and width.
 *
 * - Keep an 8px viewport margin on both sides.
 * - Narrow the panel when the viewport is too narrow for the preferred width,
 *   unless `preserveWidth` is set (Tooltip sizes to max-content).
 * - Clamp the aligned left edge so neither trigger-edge placement ever clips.
 */
export function resolveMenuHorizontal(input: MenuHorizontalInput): MenuHorizontalPlacement {
	const margin = input.margin ?? 8;
	const availableWidth = Math.max(0, input.viewportWidth - margin * 2);
	const width = input.preserveWidth ? input.panelWidth : Math.min(input.panelWidth, availableWidth);
	const desiredLeft =
		input.align === 'left'
			? input.triggerLeft
			: input.align === 'right'
				? input.triggerRight - width
				: input.triggerLeft + (input.triggerRight - input.triggerLeft - width) / 2;
	const maxLeft = Math.max(margin, input.viewportWidth - margin - width);
	const left = Math.min(Math.max(desiredLeft, margin), maxLeft);
	return { left, width };
}
