export type TokenKind =
	| 'plain'
	| 'comment'
	| 'string'
	| 'keyword'
	| 'tag'
	| 'attr'
	| 'number'
	| 'punctuation';

export interface HighlightToken {
	text: string;
	kind: TokenKind;
}

const KEYWORDS = new Set([
	'as',
	'async',
	'await',
	'break',
	'case',
	'catch',
	'class',
	'const',
	'continue',
	'default',
	'else',
	'export',
	'extends',
	'false',
	'finally',
	'for',
	'from',
	'function',
	'if',
	'import',
	'in',
	'interface',
	'let',
	'new',
	'null',
	'return',
	'switch',
	'this',
	'throw',
	'true',
	'try',
	'type',
	'typeof',
	'undefined',
	'var',
	'void',
	'while'
]);

const PUNCTUATION = new Set('{}()[];,.:=+-*/<>!?&|%^~@#'.split(''));

function push(tokens: HighlightToken[], kind: TokenKind, text: string) {
	if (!text) return;
	const last = tokens[tokens.length - 1];
	if (last && last.kind === kind) last.text += text;
	else tokens.push({ text, kind });
}

function isIdentStart(char: string | undefined): boolean {
	return !!char && /[A-Za-z_$]/.test(char);
}

function isIdentPart(char: string | undefined): boolean {
	return !!char && /[A-Za-z0-9_$]/.test(char);
}

function scanString(code: string, start: number): number {
	const quote = code[start];
	let i = start + 1;
	while (i < code.length) {
		if (code[i] === '\\') {
			i += 2;
			continue;
		}
		if (code[i] === quote) return i + 1;
		if (quote !== '`' && code[i] === '\n') return i;
		i += 1;
	}
	return code.length;
}

function scanBalancedBrace(code: string, start: number): number {
	let depth = 0;
	let i = start;
	while (i < code.length) {
		const char = code[i];
		if (char === "'" || char === '"' || char === '`') {
			i = scanString(code, i);
			continue;
		}
		if (char === '/' && code[i + 1] === '/') {
			const nl = code.indexOf('\n', i + 2);
			i = nl === -1 ? code.length : nl;
			continue;
		}
		if (char === '/' && code[i + 1] === '*') {
			const end = code.indexOf('*/', i + 2);
			i = end === -1 ? code.length : end + 2;
			continue;
		}
		if (char === '{') depth += 1;
		else if (char === '}') {
			depth -= 1;
			if (depth === 0) return i;
		}
		i += 1;
	}
	return code.length - 1;
}

function isTagStart(code: string, i: number): boolean {
	if (code[i] !== '<') return false;
	const next = code[i + 1];
	if (next === '/') return /[A-Za-z]/.test(code[i + 2] ?? '');
	if (!/[A-Za-z]/.test(next ?? '')) return false;
	const previous = i > 0 ? code[i - 1] : '';
	return !/[A-Za-z0-9_$\])]/.test(previous);
}

function scanTag(code: string, start: number, tokens: HighlightToken[]): number {
	let i = start;
	push(tokens, 'tag', '<');
	i += 1;
	if (code[i] === '/') {
		push(tokens, 'tag', '/');
		i += 1;
	}
	const nameStart = i;
	while (i < code.length && /[A-Za-z0-9_:.-]/.test(code[i])) i += 1;
	if (i > nameStart) push(tokens, 'tag', code.slice(nameStart, i));

	while (i < code.length) {
		if (code.startsWith('/>', i)) {
			push(tokens, 'tag', '/>');
			return i + 2;
		}
		if (code[i] === '>') {
			push(tokens, 'tag', '>');
			return i + 1;
		}
		if (/\s/.test(code[i])) {
			let end = i + 1;
			while (end < code.length && /\s/.test(code[end])) end += 1;
			push(tokens, 'plain', code.slice(i, end));
			i = end;
			continue;
		}
		if (code[i] === "'" || code[i] === '"' || code[i] === '`') {
			const end = scanString(code, i);
			push(tokens, 'string', code.slice(i, end));
			i = end;
			continue;
		}
		if (code[i] === '{') {
			const end = scanBalancedBrace(code, i);
			push(tokens, 'punctuation', '{');
			scan(code.slice(i + 1, end), tokens);
			push(tokens, 'punctuation', '}');
			i = Math.min(code.length, end + 1);
			continue;
		}
		if (code[i] === '=') {
			push(tokens, 'punctuation', '=');
			i += 1;
			continue;
		}
		if (/[A-Za-z_:@#-]/.test(code[i])) {
			let end = i + 1;
			while (end < code.length && /[A-Za-z0-9_:@.-]/.test(code[end])) end += 1;
			push(tokens, 'attr', code.slice(i, end));
			i = end;
			continue;
		}
		push(tokens, 'punctuation', code[i]);
		i += 1;
	}
	return i;
}

function scan(code: string, tokens: HighlightToken[]) {
	let i = 0;
	while (i < code.length) {
		const char = code[i];
		const next = code[i + 1];

		if (code.startsWith('<!--', i)) {
			const end = code.indexOf('-->', i + 4);
			const stop = end === -1 ? code.length : end + 3;
			push(tokens, 'comment', code.slice(i, stop));
			i = stop;
			continue;
		}

		if (char === '/' && next === '/') {
			const nl = code.indexOf('\n', i + 2);
			const stop = nl === -1 ? code.length : nl;
			push(tokens, 'comment', code.slice(i, stop));
			i = stop;
			continue;
		}

		if (char === '/' && next === '*') {
			const end = code.indexOf('*/', i + 2);
			const stop = end === -1 ? code.length : end + 2;
			push(tokens, 'comment', code.slice(i, stop));
			i = stop;
			continue;
		}

		if (char === '#' && (i === 0 || code[i - 1] === '\n')) {
			const nl = code.indexOf('\n', i + 1);
			const stop = nl === -1 ? code.length : nl;
			push(tokens, 'comment', code.slice(i, stop));
			i = stop;
			continue;
		}

		if (char === "'" || char === '"' || char === '`') {
			const stop = scanString(code, i);
			push(tokens, 'string', code.slice(i, stop));
			i = stop;
			continue;
		}

		if (isTagStart(code, i)) {
			i = scanTag(code, i, tokens);
			continue;
		}

		if (isIdentStart(char)) {
			let end = i + 1;
			while (isIdentPart(code[end])) end += 1;
			const word = code.slice(i, end);
			push(tokens, KEYWORDS.has(word) ? 'keyword' : 'plain', word);
			i = end;
			continue;
		}

		if (/[0-9]/.test(char)) {
			let end = i + 1;
			while (end < code.length && /[0-9A-Fa-fxX._]/.test(code[end])) end += 1;
			push(tokens, 'number', code.slice(i, end));
			i = end;
			continue;
		}

		if (PUNCTUATION.has(char)) {
			push(tokens, 'punctuation', char);
			i += 1;
			continue;
		}

		push(tokens, 'plain', char);
		i += 1;
	}
}

/** Tokenize a Svelte, TypeScript, or HTML snippet synchronously. */
export function highlightCode(code: string): HighlightToken[] {
	const tokens: HighlightToken[] = [];
	scan(code, tokens);
	return tokens;
}

export const TOKEN_CLASS: Record<TokenKind, string> = {
	plain: '',
	comment: 'text-ink-tertiary italic',
	string: 'text-success',
	keyword: 'text-accent-text font-medium',
	tag: 'text-information font-medium',
	attr: 'text-warning',
	number: 'text-danger',
	punctuation: 'text-ink-tertiary'
};
