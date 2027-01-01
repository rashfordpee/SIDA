/**
 * Ref-counted background scroll lock for modal surfaces (Dialog / Drawer).
 *
 * The shell's real scroll container is the mainframe `<main>`, not `<body>`, so
 * clamping `body` overflow is both insufficient (it misses inner scrollers) and
 * harmful (it resets the document scroll position, jumping the page to the top
 * behind the overlay). Instead we intercept wheel/touch document-wide and let
 * them through only inside an element marked `data-sida-scroll-lock-allow` that
 * can actually absorb the scroll. Nested modals are handled by a counter.
 */

let count = 0;

function findAllowed(target: EventTarget | null): HTMLElement | null {
	let node = target instanceof Element ? target : null;
	while (node && node !== document.documentElement) {
		if (node instanceof HTMLElement && node.hasAttribute('data-sida-scroll-lock-allow')) return node;
		node = node.parentElement;
	}
	return null;
}

function isScrollable(el: HTMLElement): boolean {
	return el.scrollHeight > el.clientHeight + 1;
}

function onWheel(e: WheelEvent) {
	const allowed = findAllowed(e.target);
	if (!allowed || !isScrollable(allowed)) {
		e.preventDefault();
		return;
	}
	const atTop = allowed.scrollTop <= 0;
	const atBottom = allowed.scrollTop + allowed.clientHeight >= allowed.scrollHeight - 1;
	const goingUp = e.deltaY < 0;
	// Only block when the allowed region cannot absorb the scroll — otherwise
	// the gesture would chain past it and move the background.
	if ((goingUp && atTop) || (!goingUp && atBottom)) e.preventDefault();
}

function onTouchMove(e: TouchEvent) {
	// Native range inputs own horizontal touch dragging (slider knobs). Letting
	// the browser handle the gesture does not scroll the background, and
	// cancelling touchmove here would freeze the thumb after touchstart.
	if (e.target instanceof Element && e.target.closest('input[type="range"]')) return;
	const allowed = findAllowed(e.target);
	if (!allowed || !isScrollable(allowed)) e.preventDefault();
}

export function lockScroll() {
	if (typeof document === 'undefined') return;
	count += 1;
	if (count > 1) return;
	document.addEventListener('wheel', onWheel, { passive: false, capture: true });
	document.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
}

export function unlockScroll() {
	if (typeof document === 'undefined') return;
	count = Math.max(0, count - 1);
	if (count > 0) return;
	document.removeEventListener('wheel', onWheel, { capture: true });
	document.removeEventListener('touchmove', onTouchMove, { capture: true });
}
