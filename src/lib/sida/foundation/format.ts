/**
 * Truncate long identifiers in the middle, preserving a readable head and tail
 * so refs/URLs/IDs stay scannable without destroying layout width.
 */
export function middleTruncate(value: string, maxLength = 32): string {
	if (value.length <= maxLength) return value;
	const headLen = Math.ceil(maxLength * 0.6);
	const tailLen = Math.max(1, maxLength - headLen - 1);
	return `${value.slice(0, headLen)}…${value.slice(-tailLen)}`;
}
