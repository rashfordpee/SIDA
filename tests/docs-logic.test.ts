import { describe, expect, it } from 'vitest';
import { componentBadges } from '../src/routes/docs/componentBadges';
import { demoUsageSource } from '../docs/demoRegistry';
import { highlightCode } from '../src/routes/docs/highlight';
import CodeBlock from '../src/routes/docs/CodeBlock.svelte';
import { render } from '@testing-library/svelte';

describe('docs component badges', () => {
	it('maps beta, recent since, and updated metadata to Pill badges', () => {
		expect(componentBadges({ status: 'beta', since: '0.7.0', updated: '0.7.0' })).toEqual([
			{ label: 'Beta', tone: 'warning' },
			{ label: 'New', tone: 'success' },
			{ label: 'Updated', tone: 'information' }
		]);
	});

	it('leaves older or unmarked components without badges', () => {
		expect(componentBadges({ since: '0.3.0' })).toEqual([]);
		expect(componentBadges({})).toEqual([]);
	});
});

describe('docs demo usage source', () => {
	it('builds a copyable Svelte usage snippet for prop-driven demos', () => {
		const source = demoUsageSource('Toggle', { label: 'Dark mode', checked: true });
		expect(source).toContain("import { Toggle } from 'sida-design-system';");
		expect(source).toContain('<Toggle');
		expect(source).toContain('\tlabel={"Dark mode"}');
		expect(source).toContain('\tchecked={true}');
		expect(source).toContain('/>');
	});

	it('renders callback props as callable expressions and handles empty props', () => {
		const source = demoUsageSource('BackNavigation', {
			parent: 'Components',
			onclick: () => {}
		});
		expect(source).toContain('parent={"Components"}');
		expect(source).toContain('onclick={() => {}}');
		expect(demoUsageSource('LoadingState', {})).toContain('<LoadingState />');
	});
});

describe('docs syntax highlighting', () => {
	it('tokenizes Svelte script, tags, attributes, strings, comments and numbers without changing text', () => {
		const source = `<script lang="ts">
	const count = 2; // note
	import Button from '$lib/sida/components/Button.svelte';
</script>
<div class={count > 1 ? "big" : ""}>
	<Button variant="primary">Click</Button>
</div>`;
		const tokens = highlightCode(source);
		expect(tokens.map((token) => token.text).join('')).toBe(source);
		const textFor = (kind: string) =>
			tokens
				.filter((token) => token.kind === kind)
				.map((token) => token.text)
				.join('');
		expect(textFor('comment')).toContain('// note');
		expect(textFor('keyword')).toContain('const');
		expect(textFor('tag')).toContain('Button');
		expect(textFor('attr')).toContain('variant');
		expect(textFor('string')).toContain('"primary"');
		expect(textFor('number')).toContain('2');
		expect(textFor('punctuation')).toContain('{');
	});

	it('tokenizes generated prop-driven usage snippets', () => {
		const source = demoUsageSource('Tabs', {
			items: [{ id: 'tab1', label: 'Overview' }],
			value: 'tab1'
		});
		const tokens = highlightCode(source);
		expect(tokens.map((token) => token.text).join('')).toBe(source);
		expect(tokens.some((token) => token.kind === 'keyword' && token.text === 'import')).toBe(true);
		expect(tokens.some((token) => token.kind === 'tag' && token.text.includes('Tabs'))).toBe(true);
		expect(tokens.some((token) => token.kind === 'attr' && token.text === 'items')).toBe(true);
		expect(tokens.some((token) => token.kind === 'string' && token.text.includes('tab1'))).toBe(true);
	});

	it('renders highlighted tokens as escaped spans and preserves the copy text', () => {
		const source = '<script>alert("x")</script>';
		const { container } = render(CodeBlock, { props: { code: source, label: 'Copy test source' } });
		expect(container.querySelector('script')).toBeNull();
		const code = container.querySelector('code') as HTMLElement;
		expect(code.textContent).toBe(source);
		expect(container.querySelector('button[aria-label="Copy test source"]')).toBeTruthy();
		const highlighted = [...code.querySelectorAll('span')];
		expect(highlighted.length).toBeGreaterThan(0);
		expect(highlighted.some((span) => span.className.includes('text-information'))).toBe(true);
	});
});
