// Guards the consumer theme-seeder contract: the inline script in
// `src/app.html` must match `SIDA_THEME_INIT_SCRIPT` in
// `src/lib/sida/foundation/themeInit.ts` (whitespace-insensitive).
// Consumers paste that constant into their own `app.html`, and the demo
// app must prove the exact shipped bytes — otherwise the docs prescribe
// a seeder the repo itself does not run.
import * as fs from 'node:fs';

const failures = [];
function fail(msg) {
	failures.push(msg);
}

function normalize(js) {
	return js
		.replace(/\/\/[^\n]*/g, '')
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

const appHtml = fs.readFileSync('src/app.html', 'utf8');
const scriptMatch = appHtml.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) {
	fail('src/app.html: inline pre-hydration <script> not found');
}

const themeInit = fs.readFileSync('src/lib/sida/foundation/themeInit.ts', 'utf8');
const constMatch = themeInit.match(/SIDA_THEME_INIT_SCRIPT = `([\s\S]*?)`.trim\(\)/);
if (!constMatch) {
	fail('src/lib/sida/foundation/themeInit.ts: SIDA_THEME_INIT_SCRIPT template literal not found');
}

if (scriptMatch && constMatch) {
	const inApp = normalize(scriptMatch[1]);
	const inLib = normalize(constMatch[1]);
	if (inApp !== inLib) {
		fail(
			'theme seeder drift: src/app.html inline script differs from SIDA_THEME_INIT_SCRIPT ' +
				'(update both — consumers paste the constant into their own app.html)'
		);
	}
}

if (failures.length > 0) {
	console.error('theme-init-sync guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
