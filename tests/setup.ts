import { vi } from 'vitest';

const matches = (query: string) => ({
	matches: false,
	media: query,
	onchange: null,
	addListener: vi.fn(),
	removeListener: vi.fn(),
	addEventListener: vi.fn(),
	removeEventListener: vi.fn(),
	dispatchEvent: vi.fn()
});

Object.defineProperty(window, 'matchMedia', {
	writable: true,
	configurable: true,
	value: vi.fn((query: string) => matches(query))
});

if (!window.ResizeObserver) {
	class ResizeObserverMock {
		observe() {}
		unobserve() {}
		disconnect() {}
	}
	Object.defineProperty(window, 'ResizeObserver', {
		writable: true,
		configurable: true,
		value: ResizeObserverMock
	});
	Object.defineProperty(globalThis, 'ResizeObserver', {
		writable: true,
		configurable: true,
		value: ResizeObserverMock
	});
}

if (!globalThis.crypto?.randomUUID) {
	Object.defineProperty(globalThis.crypto, 'randomUUID', {
		writable: true,
		configurable: true,
		value: () => '00000000-0000-4000-8000-000000000000'
	});
}

if (!URL.createObjectURL) {
	Object.defineProperty(URL, 'createObjectURL', {
		writable: true,
		configurable: true,
		value: vi.fn(() => 'blob:mock-url')
	});
	Object.defineProperty(URL, 'revokeObjectURL', {
		writable: true,
		configurable: true,
		value: vi.fn()
	});
} else {
	vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
	vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
}

if (!navigator.clipboard) {
	Object.defineProperty(navigator, 'clipboard', {
		writable: true,
		configurable: true,
		value: { writeText: vi.fn().mockResolvedValue(undefined) }
	});
}

if (!window.requestAnimationFrame) {
	Object.defineProperty(window, 'requestAnimationFrame', {
		writable: true,
		configurable: true,
		value: (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0)
	});
	Object.defineProperty(window, 'cancelAnimationFrame', {
		writable: true,
		configurable: true,
		value: (id: number) => clearTimeout(id)
	});
}

if (!Element.prototype.setPointerCapture) {
	Element.prototype.setPointerCapture = vi.fn();
	Element.prototype.releasePointerCapture = vi.fn();
}

if (!HTMLElement.prototype.scrollIntoView) {
	HTMLElement.prototype.scrollIntoView = vi.fn();
}

HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
	clearRect: vi.fn(),
	drawImage: vi.fn()
})) as unknown as typeof HTMLCanvasElement.prototype.getContext;

HTMLCanvasElement.prototype.toBlob = vi.fn(function (
	callback: BlobCallback | null
) {
	callback?.(new Blob(['mock'], { type: 'image/jpeg' }));
}) as unknown as typeof HTMLCanvasElement.prototype.toBlob;

// jsdom does not implement navigation; prevent anchor defaults in tests so click
// handlers can still be exercised without noisy navigation errors.
window.addEventListener(
	'click',
	(event) => {
		const target = event.target as Element | null;
		if (target?.closest?.('a[href]')) event.preventDefault();
	},
	true
);
