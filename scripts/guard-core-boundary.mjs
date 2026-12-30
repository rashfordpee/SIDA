// Guards the core package boundary: no file under components/ or foundation/
// may depend on SvelteKit app/env modules or perform network I/O directly.
// (`$lib/` imports are intentionally excluded from this guard — svelte-package
// rewrites `$lib` to relative paths in dist, so the runtime coupling to guard
// is `$app/*` / `$env/*`; see docs/kit-parameterization-backlog.md.)
import * as fs from 'node:fs';
import * as path from 'node:path';

const ROOTS = ['src/lib/sida/components', 'src/lib/sida/foundation'];
const FORBIDDEN = [
	{ label: '$app/', pattern: /\$app\// },
	{ label: '$env/', pattern: /\$env\// },
	{ label: 'fetch(', pattern: /fetch\s*\(/ },
	{ label: 'XMLHttpRequest', pattern: /XMLHttpRequest/ },
	{ label: 'axios', pattern: /axios/ },
	{ label: 'WebSocket', pattern: /WebSocket/ }
];

function walk(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = path.join(dir, entry.name);
		return entry.isDirectory() ? walk(full) : [full];
	});
}

const failures = [];
for (const root of ROOTS) {
	for (const file of walk(root)) {
		const src = fs.readFileSync(file, 'utf8');
		for (const { label, pattern } of FORBIDDEN) {
			if (pattern.test(src)) failures.push(`${file}: forbidden core dependency "${label}"`);
		}
	}
}

if (failures.length > 0) {
	console.error('core-boundary guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
console.log('core-boundary guard passed.');
