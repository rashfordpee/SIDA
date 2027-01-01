import { describe, expect, it } from 'vitest';
import { lockScroll, unlockScroll } from '$lib/sida/foundation/scrollLock';

describe('scrollLock', () => {
	it('lets range-input touch drags through while blocking background touchmove', () => {
		const range = document.createElement('input');
		range.type = 'range';
		const background = document.createElement('div');
		document.body.append(range, background);

		try {
			lockScroll();

			const rangeMove = new Event('touchmove', { bubbles: true, cancelable: true });
			range.dispatchEvent(rangeMove);
			expect(rangeMove.defaultPrevented).toBe(false);

			const backgroundMove = new Event('touchmove', { bubbles: true, cancelable: true });
			background.dispatchEvent(backgroundMove);
			expect(backgroundMove.defaultPrevented).toBe(true);
		} finally {
			unlockScroll();
			range.remove();
			background.remove();
		}
	});
});
