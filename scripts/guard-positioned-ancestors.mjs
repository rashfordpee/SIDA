// Guards the positioned-ancestor invariant behind the invisible-footprint
// session: components rendering absolutely-positioned children must
// guarantee a positioned ancestor, or the child escapes the component box
// and contributes to layout elsewhere (document scrollHeight leaks,
// scrollbar toggles, overlay spill).
//
// A component FAILS when ALL of these hold:
//  1. it has a risky child: `sr-only` on an input/button/select/textarea,
//     or an `absolute` class WITHOUT a fully-bounding inset
//     (inset-0 / inset-x-0 / inset-y-0 pin the box; anything else positions
//     at the static flow spot and can land anywhere), AND
//  2. its root element carries no relative/fixed/sticky/absolute, AND
//  3. the file contains no positioning class at all, AND
//  4. it is not on the known-exempt list (primitives documenting their own
//     containing-block contract).
//
// Heuristic limits, stated honestly: a `relative` class anywhere in the
// file passes the component even if it does not strictly ancestor the risky
// child. Prefer the wrapper-closest-to-the-child convention so the guard's
// pass means something. Fails the gate with a naming file.
import * as fs from 'node:fs';
import * as path from 'node:path';

const DIR = 'src/lib/sida/components';
const EXEMPT = new Set([
	'Tooltip.svelte',
	'Drawer.svelte',
	'Dialog.svelte',
	'Menu.svelte',
	'ConfirmDialog.svelte',
	'InfoNetEdgeTab.svelte',
	'CelebrationBurst.svelte'
]);

const failures = [];

// sr-only on a form control (replaced elements keep layout footprint).
const RISKY_SR_ONLY = /<(input|button|select|textarea)\b[^>]*\bsr-only\b/;
// absolute without a fully-bounding inset on the same element.
const RISKY_ABSOLUTE = /class="[^"]*\babsolute\b(?![^"]*\binset-[xy]-0\b)(?![^"]*\binset-0\b)[^"]*"/;

function rootClass(source) {
	const stripped = source
		.replace(/<script[\s\S]*?<\/script>/g, '')
		.replace(/<style[\s\S]*?<\/style>/g, '')
		.replace(/<!--[\s\S]*?-->/g, '');
	const m = stripped.match(
		/<(div|section|button|span|a|label|fieldset|form|nav|header|aside|main|ul|ol|li|table|p)\b([^>]*?)>/
	);
	if (!m) return null;
	const cls = (m[2].match(/class="([^"]*)"/) || [])[1] ?? '';
	return cls;
}

function hasPositioning(source) {
	return /\b(relative|fixed|sticky|absolute)\b/.test(
		source.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
	);
}

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.svelte'))) {
	if (EXEMPT.has(file)) continue;
	const source = fs.readFileSync(path.join(DIR, file), 'utf8');
	const risky = RISKY_SR_ONLY.test(source) || RISKY_ABSOLUTE.test(source);
	if (!risky) continue;
	const root = rootClass(source);
	const rootPositioned = root !== null && /\b(relative|fixed|sticky|absolute)\b/.test(root);
	if (!rootPositioned && !hasPositioning(source)) {
		failures.push(
			`${file}: risky abs-pos child (sr-only control or unbounded absolute) with no positioned ancestor — add relative, or document the contract and exempt it here`
		);
	}
}

if (failures.length > 0) {
	console.error('positioned-ancestor guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
console.log('positioned-ancestor guard passed.');
