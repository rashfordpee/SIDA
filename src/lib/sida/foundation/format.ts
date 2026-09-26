const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

export function formatNaira(amount: number): string {
	return naira.format(amount);
}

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

/**
 * Human, compact relative time — the InfoNET timestamp language
 * ("Just now" / "2h ago" / "Yesterday" / "3d ago" / "In 2d"). Accepts an ISO
 * string; an unparseable value is returned unchanged so seeded string
 * timestamps still render.
 */
export function relativeTime(input: string | Date, now: Date = new Date()): string {
	const then = input instanceof Date ? input : new Date(input);
	if (Number.isNaN(then.getTime())) return typeof input === 'string' ? input : '';
	const diffSeconds = (then.getTime() - now.getTime()) / 1000;
	const past = diffSeconds < 0;
	const s = Math.abs(diffSeconds);
	const fmt = (n: number, unit: string) => (past ? `${n}${unit} ago` : `In ${n}${unit}`);

	if (s < 45) return 'Just now';
	if (s < 3600) return fmt(Math.round(s / 60), 'm');
	if (s < 86400) return fmt(Math.round(s / 3600), 'h');
	if (s < 172800) return past ? 'Yesterday' : 'Tomorrow';
	if (s < 604800) return fmt(Math.round(s / 86400), 'd');
	if (s < 2629800) return fmt(Math.round(s / 604800), 'w');
	return then.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export interface DeadlineCue {
	text: string;
	tone: 'accent' | 'warning' | 'danger';
	/** true once the deadline day has passed — the notice is void */
	expired: boolean;
}

/**
 * Day-granularity deadline language for InfoNET items ("Due in 3d" /
 * "Due tomorrow" / "Due today" / "Expired"). Accepts an ISO date
 * (YYYY-MM-DD from the CMS date input) or datetime; compares calendar days in
 * local time so timezone edges can't shift the cue. Empty/invalid → null
 * (caller renders the normal timestamp).
 */
export function formatDeadline(input: string | undefined, now: Date = new Date()): DeadlineCue | null {
	if (!input || !input.trim()) return null;
	const trimmed = input.trim();
	const dateOnly = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
	const day = dateOnly
		? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
		: new Date(trimmed);
	if (Number.isNaN(day.getTime())) return null;
	const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const diffDays = Math.round(
		(startOfDay(day).getTime() - startOfDay(now).getTime()) / 86400000
	);
	if (diffDays < 0) return { text: 'Expired', tone: 'danger', expired: true };
	if (diffDays === 0) return { text: 'Due today', tone: 'warning', expired: false };
	if (diffDays === 1) return { text: 'Due tomorrow', tone: 'accent', expired: false };
	return { text: `Due in ${diffDays}d`, tone: 'accent', expired: false };
}

/** Void check: a notice whose deadline day has passed is expired. */
export function isDeadlineExpired(deadlineAt: string | undefined, now: Date = new Date()): boolean {
	return formatDeadline(deadlineAt, now)?.expired ?? false;
}

