// Guards the component metadata contract:
//   1. Metadata keys match the globbed src/lib/sida/components/*.svelte set
//      exactly, in both directions (no missing or stale entries).
//   2. Every docs registry entry declares a valid origin ('lab' or 'organic').
//   3. Every generated prop carries a non-empty description.
//
// Store-driven components (Toast) legitimately have zero generated props;
// for those we validate the handwritten registry entry/description instead
// of failing on the empty generated list.
import * as fs from 'node:fs';
import * as path from 'node:path';
import ts from 'typescript';

const failures = [];
function fail(msg) {
	failures.push(msg);
}

const COMPONENTS_DIR = 'src/lib/sida/components';
const REGISTRY_FILE = 'docs/componentRegistry.ts';
const GENERATED_FILE = 'docs/componentProps.generated.ts';

const files = fs.readdirSync(COMPONENTS_DIR).filter((f) => f.endsWith('.svelte'));
const ids = files.map((f) => f.replace('.svelte', ''));

// Parse generated metadata (plain JSON after the TS prefix).
const genSrc = fs.readFileSync(GENERATED_FILE, 'utf8');
let generated;
try {
	generated = JSON.parse(genSrc.slice(genSrc.indexOf('= ') + 2).trim().replace(/;\s*$/, ''));
} catch (err) {
	fail(`${GENERATED_FILE}: could not parse generated metadata (${err.message})`);
	generated = {};
}

// Parse every registry entry and its origin from the registry source.
const regSrc = fs.readFileSync(REGISTRY_FILE, 'utf8');
const registry = new Map();
// Slice each entry from its `meta['X'] = m(` start to the next entry (or
// EOF). A non-greedy `);` regex would stop early when a description string
// itself contains `);` (e.g. "...(links); takes precedence").
const entryStarts = [...regSrc.matchAll(/meta\['([^']+)'\]\s*=\s*m\(/g)];
for (let i = 0; i < entryStarts.length; i++) {
	const name = entryStarts[i][1];
	const start = entryStarts[i].index;
	const end = i + 1 < entryStarts.length ? entryStarts[i + 1].index : regSrc.length;
	const body = regSrc.slice(start, end);
	const originMatch = body.match(/\{\s*origin:\s*'([^']+)'\s*\}/);
	registry.set(name, originMatch ? originMatch[1] : null);
}

for (const [name, origin] of registry) {
	if (!origin) fail(`${REGISTRY_FILE}: meta['${name}'] is missing an origin`);
	else if (origin !== 'lab' && origin !== 'organic')
		fail(`${REGISTRY_FILE}: meta['${name}'] has invalid origin "${origin}" (expected 'lab' or 'organic')`);
}

const idSet = new Set(ids);
for (const id of ids) {
	if (!registry.has(id)) fail(`${REGISTRY_FILE}: missing registry entry for component "${id}"`);
}
for (const name of registry.keys()) {
	if (!idSet.has(name))
		fail(`${REGISTRY_FILE}: stale metadata entry "${name}" has no matching ${COMPONENTS_DIR}/*.svelte file`);
}

// Evaluate the registry to get effective metadata (used for zero-generated
// store-driven components too).
let docsById = new Map();
try {
	const fakeGlob = Object.fromEntries(ids.map((id) => [`/src/lib/sida/components/${id}.svelte`, {}]));
	const patched = regSrc.replace(
		"import.meta.glob('/src/lib/sida/components/*.svelte')",
		JSON.stringify(fakeGlob)
	);
	const js = ts.transpileModule(patched, {
		compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
	}).outputText;
	const mod = { exports: {} };
	new Function('exports', 'require', 'module', js)(
		mod.exports,
		(id) => (id === './componentProps.generated' ? { componentProps: generated } : {}),
		mod
	);
	docsById = new Map(mod.exports.getAllComponents().map((c) => [c.id, c]));
} catch (err) {
	fail(`${REGISTRY_FILE}: could not evaluate registry (${err.message})`);
}

// Check generated props only where the component actually generated props.
for (const id of ids) {
	const props = generated[id];
	if (!Array.isArray(props)) {
		fail(`${GENERATED_FILE}: missing generated entry for component "${id}"`);
		continue;
	}
	if (props.length > 0) {
		for (const prop of props) {
			if (typeof prop.description !== 'string' || !prop.description.trim())
				fail(`${GENERATED_FILE}: ${id}.${prop.name} has an empty description`);
		}
		continue;
	}
	// Zero generated props (store-driven component): validate the registry
	// entry/description rather than the empty generated list.
	const doc = docsById.get(id);
	if (!doc) {
		fail(`${REGISTRY_FILE}: no effective registry entry for zero-prop component "${id}"`);
		continue;
	}
	if (!doc.description?.trim())
		fail(`${REGISTRY_FILE}: zero-prop component "${id}" has no registry description`);
	for (const prop of doc.props ?? []) {
		if (typeof prop.description !== 'string' || !prop.description.trim())
			fail(`${REGISTRY_FILE}: zero-prop registry row ${id}.${prop.name} has an empty description`);
	}
}

if (failures.length > 0) {
	console.error('component-metadata guard FAILED:\n- ' + failures.join('\n- '));
	process.exit(1);
}
console.log('component-metadata guard passed.');
