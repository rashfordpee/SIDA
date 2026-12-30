import { createRawSnippet } from 'svelte';

export function snippet(html = '<span>content</span>') {
	return createRawSnippet(() => ({ render: () => html }));
}

export const content = () => snippet('<span>content</span>');
