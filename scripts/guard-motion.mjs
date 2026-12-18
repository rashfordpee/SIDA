// Guards the SIDA motion contract:
//   1. Duration/ease tokens (including standard ease-out and reduced-motion
//      zeroing) are defined in foundation/tokens.css.
//   2. Tailwind's duration/ease namespaces bridge to those tokens.
//   3. Component markup avoids transition-all and raw numeric durations.
import * as fs from 'node:fs';
import * as path from 'node:path';

const failures = [];
function fail(msg) {
	failures.push(msg);
}

const tokens = fs.readFileSync('src/lib/sida/foundation/tokens.css', 'utf8');
const theme = fs.readFileSync('src/lib/sida/foundation/theme.css', 'utf8');

for (const token of [
	'--sida-duration-fast: 120ms',
	'--sida-duration-base: 200ms',
	'--sida-duration-slow: 320ms',
	'--sida-ease-standard: cubic-bezier(0.2, 0, 0, 1)',
	'--sida-ease-out: cubic-bezier(0.16, 1, 0.3, 1)'
]) {
	if (!tokens.includes(token)) fail(`tokens.css: missing "${token}"`);
}

const reduced = tokens.slice(tokens.indexOf('@media (prefers-reduced-motion: reduce)'));
for (const token of ['--sida-duration-fast: 0ms', '--sida-duration-base: 0ms', '--sida-duration-slow: 0ms']) {
	if (!reduced.includes(token)) fail(`tokens.css: reduced motion does not zero ${token.split(':')[0]}`);
}

if (!theme.includes('--transition-duration-fast: var(--sida-duration-fast)') ||
	!theme.includes('--transition-duration-base: var(--sida-duration-base)') ||
	!theme.includes('--transition-duration-slow: var(--sida-duration-slow)')) {
	fail('theme.css: duration utilities are not bridged to --transition-duration-*');
}
if (!theme.includes('--ease-out: var(--sida-ease-out)')) {
	fail('theme.css: ease-out utility is not bridged to --sida-ease-out');
}

const numericDuration = /\bduration-(?:75|100|150|200|300|500|700|1000)\b/;

function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full);
		else if (entry.name.endsWith('.svelte') || entry.name.endsWith('.css')) {
			const source = fs.readFileSync(full, 'utf8');
			source.split('\n').forEach((line, i) => {
				if (line.includes('transition-all')) fail(`${full}:${i + 1}: use an explicit transition property instead of transition-all`);
				if (numericDuration.test(line)) fail(`${full}:${i + 1}: use a duration token instead of a raw duration utility`);
			});
		}
	}
}

walk('src/lib/sida');

if (failures.length > 0) {
	console.error('motion guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
console.log('motion guard passed.');
