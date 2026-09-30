/**
 * Shared SIDA field styling for the floating-input family (Select, TextArea,
 * SearchField). Kept in ONE place so a state/border/label fix never needs
 * repeating across sibling components.
 */

/** Base surface for a field control (4px radius ladder, canvas surface). */
export const fieldSurfaceClass =
	'w-full rounded-[var(--sida-radius-xs)] border bg-canvas text-[16px] text-ink placeholder:text-ink-tertiary transition duration-150 ease-standard hover:border-line-strong focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

/** Border state: danger on error, otherwise default line with accent focus. */
export function fieldBorderClass(error: string): string {
	return error ? 'border-danger' : 'border-line-default focus:border-accent';
}

/** Floating-label position: floated above the field, or centred as placeholder.
 *  The floated patch reads --field-surface (container-provided, canvas
 *  fallback) so it matches whatever surface the field sits on. */
export function fieldFloatingLabelClass(floating: boolean): string {
	return floating
		? 'top-0 -translate-y-1/2 scale-[0.78] bg-[var(--field-surface,var(--sida-surface-canvas))]'
		: 'top-1/2 -translate-y-1/2 scale-100';
}

/** Floating-label tint: accent while focused, tertiary otherwise (restrained). */
export function fieldLabelTint(focused: boolean): string {
	return focused ? 'text-accent' : 'text-ink-tertiary';
}