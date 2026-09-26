const SIZE_RE = /^size-\d/;

/**
 * Merge Tailwind class strings, letting the consumer's classes win over the
 * component's defaults when they share a utility prefix. Only `size-*`
 * utilities are deduplicated — the only prefix that creates conflicts in
 * Avatar sizing.
 */
export function mergeClasses(componentClasses: string, consumerClasses: string): string {
	const parts = [...componentClasses.split(/\s+/), ...consumerClasses.split(/\s+/)].filter(Boolean);
	const lastSizeIdx = parts.findLastIndex((p) => SIZE_RE.test(p));
	return parts
		.filter((p, i) => {
			if (!SIZE_RE.test(p)) return true;
			return i === lastSizeIdx;
		})
		.join(' ');
}
