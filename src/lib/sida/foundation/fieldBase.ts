/**
 * Shared SIDA field styling for the floating-field family (FloatingInput,
 * Select, TextArea, SearchField). Kept in ONE place so a state/border/label
 * fix never needs repeating across sibling components.
 */

/** Base control surface: transparent so the surrounding surface shows
 *  through; the visible border lives on the decorative fieldset overlay. */
export const fieldSurfaceClass =
	'w-full rounded-[var(--sida-radius-xs)] bg-transparent text-[16px] text-ink placeholder:text-ink-tertiary transition duration-fast ease-standard focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

/** Decorative fieldset border overlay. Parent wrapper must be `relative group`.
 *  Negative top offsets by half the legend text height (0.6825rem / 2) so the
 *  native top border (drawn at the legend box's vertical center) sits on the
 *  control top edge; bottom stays anchored to the control bottom. */
export function fieldOverlayClass({
	error = '',
	focused = false,
	disabled = false
}: {
	error?: string;
	focused?: boolean;
	disabled?: boolean;
}): string {
	const border = error ? 'border-danger' : focused ? 'border-accent' : 'border-line-default';
	const hover = !error && !focused && !disabled ? ' group-hover:border-line-strong' : '';
	const opacity = disabled ? ' opacity-50' : '';
	return `pointer-events-none absolute inset-x-0 bottom-0 top-[-0.34125rem] z-[1] m-0 p-0 [min-inline-size:0] rounded-[var(--sida-radius-xs)] border transition duration-fast ease-standard ${border}${hover}${opacity}`;
}

/** Native fieldset/legend notch: legend max-width collapses the border gap
 *  when resting and opens it as the visible label floats. */
export function fieldLegendClass(floating: boolean): string {
	return `float-none my-0 mr-0 ml-[calc(1rem_-_1px)] block w-auto overflow-hidden whitespace-nowrap p-0 [font:inherit] leading-[0]! transition-[max-width] duration-fast ease-standard ${floating ? 'max-w-full' : 'max-w-[0.01px]'}`;
}

/** Hidden legend copy sized to the floated label's visual width:
 *  text-sm (0.875rem) scaled 0.78 = 0.6825rem,
 *  px-1 (0.25rem) scaled 0.78 = 0.195rem each side. */
export const fieldLegendTextClass =
	'invisible inline-block whitespace-nowrap px-[0.195rem] text-[0.6825rem] leading-none';

/** Floating-label position: floated above the field, or centred as placeholder. */
export function fieldFloatingLabelClass(floating: boolean): string {
	return floating ? 'top-0 -translate-y-1/2 scale-[0.78]' : 'top-1/2 -translate-y-1/2 scale-100';
}

/** Floating-label tint: accent while focused, tertiary otherwise (restrained). */
export function fieldLabelTint(focused: boolean): string {
	return focused ? 'text-accent' : 'text-ink-tertiary';
}
