// Guards the <html>-owns-scopes invariant behind the recurring theme-flip
// regression: theme / product / font-size scope classes must live ONLY on
// document.documentElement (stores.ts subscriber + app.html seeder) and
// never on SSR-rendered wrapper divs (which bake stale defaults and flash
// over persisted settings on reload). Fails the gate with a naming file.
import * as fs from 'node:fs';

const failures = [];
function fail(msg) {
	failures.push(msg);
}

const stores = fs.readFileSync('src/lib/sida/foundation/stores.ts', 'utf8');
const scopesMatch = stores.match(/export const sidaScopes[\s\S]*?\n\}\);/);
if (!scopesMatch) {
	fail('stores.ts: sidaScopes derived not found');
} else {
	for (const prefix of ['theme-', 'sida-product-', 'font-size-']) {
		if (scopesMatch[0].includes(prefix)) {
			fail(`stores.ts: sidaScopes must not contain '${prefix}' (belongs on <html> only)`);
		}
	}
}
// The hardcoded product class list must stay gone (dynamic prefix sweep
// instead). THEME_/FONT_SIZE_ lists are fine — those value sets are closed.
if (/PRODUCT_CLASSES/.test(stores)) {
	fail('stores.ts: PRODUCT_CLASSES is replaced by the dynamic sida-product- sweep');
}

const layout = fs.readFileSync('src/routes/+layout.svelte', 'utf8');
if (/sidaScopes|theme-|sida-product-|font-size-/.test(layout)) {
	fail('src/routes/+layout.svelte: root wrapper must carry no theme/product/font-size scopes');
}

const appHtml = fs.readFileSync('src/app.html', 'utf8');
for (const needle of ['sida-preload', 'sida-product-', 'theme-', 'font-size-']) {
	if (!appHtml.includes(needle)) fail(`src/app.html: pre-hydration seeder missing '${needle}'`);
}

// No stale `product-` (non-sida) accent scopes anywhere in shipped or demo CSS.
for (const file of ['src/lib/sida/foundation/tokens.css', 'demo/product-accents.css']) {
	const css = fs.readFileSync(file, 'utf8');
	const stale = css.match(/\.product-[a-z0-9]/g);
	if (stale) fail(`${file}: stale non-sida product scopes: ${[...new Set(stale)].join(', ')}`);
}

if (failures.length > 0) {
	console.error('scope-ownership guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
console.log('scope-ownership guard passed.');
