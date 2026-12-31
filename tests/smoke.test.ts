import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/svelte';
import { smokeCases } from './catalogSmokeCases';

describe('catalog default render smoke', () => {
	for (const [name, Component, props] of smokeCases) {
		it(`${name} renders with default/minimal props`, () => {
			expect(() => render(Component, props ? { props } : {})).not.toThrow();
		});
	}
});
