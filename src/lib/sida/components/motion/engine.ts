export type Intensity = 'subtle' | 'medium' | 'strong';

export interface BurstSpec {
	rect: { left: number; top: number; width: number; height: number };
	palette: string[];
	count: number;
	duration: number;
	mode: 'disintegrate' | 'celebrate';
}

interface Particle {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;
	color: string;
	alpha: number;
	life: number;
	decay: number;
	rotation: number;
	spin: number;
	gravity: number;
	shape: 'rect' | 'circle';
}

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let rafId: number | null = null;
let lastTime = 0;

function rand(min: number, max: number): number {
	return min + Math.random() * (max - min);
}

/* ------------------------------------------------------------------ *
 *  Colour helpers — parse hex/rgb strings, shift lightness, return hex.
 *  Used by the balloon renderer to produce gradient shading from a
 *  single palette colour.                                          *
 * ------------------------------------------------------------------ */

function parseColor(raw: string): { r: number; g: number; b: number } | null {
	const hex = raw.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
	if (hex) return { r: parseInt(hex[1], 16), g: parseInt(hex[2], 16), b: parseInt(hex[3], 16) };
	const rgb = raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
	if (rgb) return { r: +rgb[1], g: +rgb[2], b: +rgb[3] };
	return null;
}

function toHex(r: number, g: number, b: number): string {
	const h = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
	return `#${((1 << 24) + (h(r) << 16) + (h(g) << 8) + h(b)).toString(16).slice(1)}`;
}

function lighten(raw: string, amount: number): string {
	const c = parseColor(raw);
	if (!c) return raw;
	const f = 1 + amount;
	return toHex(c.r * f, c.g * f, c.b * f);
}

function darken(raw: string, amount: number): string {
	const c = parseColor(raw);
	if (!c) return raw;
	const f = 1 - amount;
	return toHex(c.r * f, c.g * f, c.b * f);
}

/* ================================================================== *
 *  DISINTEGRATION particle system (unchanged — used by burst()).      *
 * ================================================================== */

function ensureCanvas(): void {
	if (canvas) return;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	canvas = document.createElement('canvas');
	canvas.setAttribute('aria-hidden', 'true');
	canvas.style.position = 'fixed';
	canvas.style.inset = '0';
	canvas.style.pointerEvents = 'none';
	canvas.style.zIndex = '9999';
	canvas.width = Math.round(window.innerWidth * dpr);
	canvas.height = Math.round(window.innerHeight * dpr);
	canvas.style.width = `${window.innerWidth}px`;
	canvas.style.height = `${window.innerHeight}px`;
	document.body.appendChild(canvas);
	ctx = canvas.getContext('2d');
	ctx?.scale(dpr, dpr);
}

function removeCanvas(): void {
	canvas?.remove();
	canvas = null;
	ctx = null;
}

function draw(p: Particle): void {
	if (!ctx) return;
	ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * p.life));
	ctx.fillStyle = p.color;
	ctx.save();
	ctx.translate(p.x, p.y);
	ctx.rotate(p.rotation);
	if (p.shape === 'rect') {
		ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
	} else {
		ctx.beginPath();
		ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}

function tick(now: number): void {
	const dt = Math.min((now - lastTime) / 1000, 0.05);
	lastTime = now;
	if (ctx) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
	for (const p of particles) {
		p.life -= p.decay * dt;
		if (p.life <= 0) continue;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
		p.vy += p.gravity * dt;
		p.rotation += p.spin * dt;
		p.vx *= 0.99;
		draw(p);
	}
	particles = particles.filter((p) => p.life > 0);
	if (particles.length === 0) {
		rafId = null;
		removeCanvas();
	} else {
		rafId = requestAnimationFrame(tick);
	}
}

/**
 * Spawn a burst of palette-coloured particles. Returns a cancel function that
 * removes only this burst's particles (used by components on unmount / retrigger).
 */
export function burst(spec: BurstSpec): () => void {
	ensureCanvas();
	const mine: Particle[] = [];
	const { rect, palette, count, duration, mode } = spec;
	const cx = rect.left + rect.width / 2;
	const cy = rect.top + rect.height / 2;
	const decay = 1 / Math.max(duration / 1000, 0.001);
	for (let i = 0; i < count; i++) {
		const x = rect.left + Math.random() * rect.width;
		const y = rect.top + Math.random() * rect.height;
		const angle = Math.atan2(y - cy, x - cx) + rand(-0.5, 0.5);
		const speed = mode === 'celebrate' ? rand(50, 170) : rand(40, 120);
		const vx = Math.cos(angle) * speed;
		const vy = Math.sin(angle) * speed - (mode === 'celebrate' ? rand(80, 180) : rand(20, 90));
		const p: Particle = {
			x,
			y,
			vx,
			vy,
			size: mode === 'celebrate' ? rand(3, 6) : rand(2, 7),
			color: palette[i % palette.length],
			alpha: rand(0.55, 0.95),
			life: rand(0.7, 1),
			decay,
			rotation: rand(0, Math.PI * 2),
			spin: rand(-6, 6),
			gravity: mode === 'celebrate' ? rand(180, 340) : rand(60, 160),
			shape: Math.random() < 0.6 ? 'rect' : 'circle'
		};
		mine.push(p);
		particles.push(p);
	}
	if (rafId === null) {
		lastTime = performance.now();
		rafId = requestAnimationFrame(tick);
	}
	return () => {
		particles = particles.filter((q) => !mine.includes(q));
		if (particles.length === 0) {
			if (rafId !== null) cancelAnimationFrame(rafId);
			rafId = null;
			removeCanvas();
		}
	};
}

/* ================================================================== *
 *  CONFETTI system — visually distinct from the disintegration       *
 *  scatter. Elongated rectangular paper pieces with flutter,         *
 *  tumble, and higher opacity on a dedicated canvas.                 *
 * ================================================================== */

export interface ConfettiSpec {
	rect: { left: number; top: number; width: number; height: number };
	palette: string[];
	count: number;
	duration: number;
}

interface ConfettiPiece {
	x: number;
	y: number;
	vx: number;
	vy: number;
	w: number;
	h: number;
	color: string;
	alpha: number;
	life: number;
	decay: number;
	rotation: number;
	spin: number;
	gravity: number;
	flutter: number;
	flutterFreq: number;
	flutterPhase: number;
	age: number;
}

let confettiCanvas: HTMLCanvasElement | null = null;
let confettiCtx: CanvasRenderingContext2D | null = null;
let confettiPieces: ConfettiPiece[] = [];
let confettiRafId: number | null = null;
let confettiLast = 0;

function ensureConfettiCanvas(): void {
	if (confettiCanvas) return;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	confettiCanvas = document.createElement('canvas');
	confettiCanvas.setAttribute('aria-hidden', 'true');
	confettiCanvas.style.position = 'fixed';
	confettiCanvas.style.inset = '0';
	confettiCanvas.style.pointerEvents = 'none';
	confettiCanvas.style.zIndex = '9999';
	confettiCanvas.width = Math.round(window.innerWidth * dpr);
	confettiCanvas.height = Math.round(window.innerHeight * dpr);
	confettiCanvas.style.width = `${window.innerWidth}px`;
	confettiCanvas.style.height = `${window.innerHeight}px`;
	document.body.appendChild(confettiCanvas);
	confettiCtx = confettiCanvas.getContext('2d');
	confettiCtx?.scale(dpr, dpr);
}

function removeConfettiCanvas(): void {
	confettiCanvas?.remove();
	confettiCanvas = null;
	confettiCtx = null;
}

function drawConfettiPiece(p: ConfettiPiece): void {
	if (!confettiCtx) return;
	confettiCtx.globalAlpha = Math.max(0, Math.min(1, p.alpha * p.life));
	confettiCtx.fillStyle = p.color;
	confettiCtx.save();
	confettiCtx.translate(p.x, p.y);
	confettiCtx.rotate(p.rotation);
	confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
	confettiCtx.restore();
}

function confettiTick(now: number): void {
	const dt = Math.min((now - confettiLast) / 1000, 0.05);
	confettiLast = now;
	if (!confettiCtx) return;
	confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

	for (const p of confettiPieces) {
		p.life -= p.decay * dt;
		if (p.life <= 0) continue;
		p.age += dt;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
		p.vy += p.gravity * dt;
		p.vx += Math.sin(p.age * p.flutterFreq + p.flutterPhase) * p.flutter * dt;
		p.vx *= 0.98;
		p.rotation += p.spin * dt;
		drawConfettiPiece(p);
	}

	confettiPieces = confettiPieces.filter((p) => p.life > 0);
	if (confettiPieces.length === 0) {
		confettiRafId = null;
		removeConfettiCanvas();
	} else {
		confettiRafId = requestAnimationFrame(confettiTick);
	}
}

/**
 * Spawn a burst of confetti — elongated rectangular paper pieces that burst
 * outward from the target rect, flutter horizontally, tumble, and fall under
 * gravity. Visually distinct from the disintegration particle scatter.
 * Returns a cancel function.
 */
export function confetti(spec: ConfettiSpec): () => void {
	ensureConfettiCanvas();
	const mine: ConfettiPiece[] = [];
	const { rect, palette, count, duration } = spec;
	const cx = rect.left + rect.width / 2;
	const cy = rect.top + rect.height / 2;
	const decay = 1 / Math.max(duration / 1000, 0.001);

	for (let i = 0; i < count; i++) {
		const angle = rand(0, Math.PI * 2);
		const speed = rand(80, 220);
		const piece: ConfettiPiece = {
			x: cx,
			y: cy,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed - rand(120, 260),
			w: rand(4, 8),
			h: rand(6, 16),
			color: palette[i % palette.length],
			alpha: rand(0.75, 1.0),
			life: rand(0.7, 1),
			decay,
			rotation: rand(0, Math.PI * 2),
			spin: rand(-8, 8),
			gravity: rand(120, 260),
			flutter: rand(15, 40),
			flutterFreq: rand(3, 7),
			flutterPhase: rand(0, Math.PI * 2),
			age: 0
		};
		mine.push(piece);
		confettiPieces.push(piece);
	}

	if (confettiRafId === null) {
		confettiLast = performance.now();
		confettiRafId = requestAnimationFrame(confettiTick);
	}

	return () => {
		confettiPieces = confettiPieces.filter((q) => !mine.includes(q));
		if (confettiPieces.length === 0) {
			if (confettiRafId !== null) cancelAnimationFrame(confettiRafId);
			confettiRafId = null;
			removeConfettiCanvas();
		}
	};
}

/* ================================================================== *
 *  Palette derivation + duration formatter (shared utilities).        *
 * ================================================================== */

/**
 * Derive a theme-aware particle palette from an element's computed styles and
 * the active SIDA tokens — never a hardcoded brand colour.
 */
export function derivePalette(el: HTMLElement): string[] {
	const cs = getComputedStyle(el);
	const root = getComputedStyle(document.documentElement);
	const grab = (name: string) => root.getPropertyValue(name).trim();
	const raw = [
		cs.backgroundColor,
		cs.color,
		grab('--sida-product-accent'),
		grab('--sida-product-accent-text'),
		grab('--sida-border-default')
	];
	const clean = raw.filter(
		(c) => c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)' && c !== 'rgba(0,0,0,0)'
	);
	return [...new Set(clean)];
}

/**
 * Format the elapsed time since a member joined as a human, readable duration —
 * "2 years, 1 month, 5 days" — for milestone celebrations, rather than a static
 * "Member since <date>" string. Pure and side-effect free.
 */
export function formatMemberDuration(since: Date, now: Date = new Date()): string {
	let years = now.getFullYear() - since.getFullYear();
	let months = now.getMonth() - since.getMonth();
	let days = now.getDate() - since.getDate();

	if (days < 0) {
		months -= 1;
		days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
	}
	if (months < 0) {
		years -= 1;
		months += 12;
	}

	years = Math.max(0, years);
	months = Math.max(0, months);
	days = Math.max(0, days);

	const parts: string[] = [];
	if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
	if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
	if (days > 0 || parts.length === 0) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
	return parts.join(', ');
}

/* ================================================================== *
 *  BALLOON system — glossy, dimensional balloons with gradient body,  *
 *  specular highlight, knot, and trailing string.                     *
 * ================================================================== */

export interface BalloonSpec {
	count: number;
	palette: string[];
	duration: number;
}

interface Balloon {
	x: number;
	startY: number;
	targetY: number;
	size: number;
	color: string;
	age: number;
	dur: number;
	riseDur: number;
	wobbleAmp: number;
	wobbleFreq: number;
	phase: number;
	sway: number;
	drift: number;
}

let balloonCanvas: HTMLCanvasElement | null = null;
let balloonCtx: CanvasRenderingContext2D | null = null;
let balloons: Balloon[] = [];
let balloonRafId: number | null = null;
let balloonLast = 0;

function ensureBalloonCanvas(): void {
	if (balloonCanvas) return;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	balloonCanvas = document.createElement('canvas');
	balloonCanvas.setAttribute('aria-hidden', 'true');
	balloonCanvas.style.position = 'fixed';
	balloonCanvas.style.inset = '0';
	balloonCanvas.style.pointerEvents = 'none';
	balloonCanvas.style.zIndex = '10';
	balloonCanvas.width = Math.round(window.innerWidth * dpr);
	balloonCanvas.height = Math.round(window.innerHeight * dpr);
	balloonCanvas.style.width = `${window.innerWidth}px`;
	balloonCanvas.style.height = `${window.innerHeight}px`;
	document.body.appendChild(balloonCanvas);
	balloonCtx = balloonCanvas.getContext('2d');
	balloonCtx?.scale(dpr, dpr);
}

function removeBalloonCanvas(): void {
	balloonCanvas?.remove();
	balloonCanvas = null;
	balloonCtx = null;
}

function easeOutCubic(t: number): number {
	return 1 - Math.pow(1 - t, 3);
}

function drawBalloon(ctx: CanvasRenderingContext2D, b: Balloon): void {
	const r = b.size;
	const p = Math.max(0, Math.min(1, b.age / b.riseDur));
	const settled = p >= 1;
	const bob = settled ? Math.sin(b.age * b.wobbleFreq * 0.5 + b.phase) * b.wobbleAmp * 0.35 : 0;
	const cy = settled ? b.targetY + bob : b.startY + (b.targetY - b.startY) * easeOutCubic(p);
	const sway = Math.sin(b.age * b.sway + b.phase) * 0.12;

	const fadeIn = Math.min(1, b.age / 0.3);
	const fadeOut = Math.min(1, Math.max(0, (b.dur - b.age) / 0.4));
	const alpha = Math.min(fadeIn, fadeOut);

	const rx = r;
	const ry = r * 1.15;

	ctx.save();
	ctx.globalAlpha = alpha;
	ctx.translate(b.x, cy);
	ctx.rotate(sway);

	// --- String trailing down from knot ---
	const stringLen = r * 1.8;
	const stringSwayX = Math.sin(b.age * 1.8 + b.phase) * r * 0.25;
	ctx.strokeStyle = `rgba(0,0,0,0.18)`;
	ctx.lineWidth = 0.8;
	ctx.beginPath();
	ctx.moveTo(0, ry + 5);
	ctx.quadraticCurveTo(stringSwayX * 0.6, ry + stringLen * 0.5, stringSwayX, ry + stringLen);
	ctx.stroke();

	// --- Balloon body with gradient shading for 3D form ---
	const bodyGrad = ctx.createRadialGradient(-rx * 0.3, -ry * 0.3, rx * 0.1, 0, 0, rx * 1.2);
	bodyGrad.addColorStop(0, lighten(b.color, 0.22));
	bodyGrad.addColorStop(0.5, b.color);
	bodyGrad.addColorStop(1, darken(b.color, 0.28));

	ctx.shadowColor = b.color;
	ctx.shadowBlur = 14;
	ctx.fillStyle = bodyGrad;
	ctx.beginPath();
	ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
	ctx.fill();

	// Reset shadow before drawing detail elements
	ctx.shadowColor = 'transparent';
	ctx.shadowBlur = 0;

	// --- Specular highlight — sharp, glossy ping ---
	const hl = ctx.createRadialGradient(-rx * 0.35, -ry * 0.4, 0, -rx * 0.35, -ry * 0.4, rx * 0.6);
	hl.addColorStop(0, 'rgba(255,255,255,0.85)');
	hl.addColorStop(0.3, 'rgba(255,255,255,0.3)');
	hl.addColorStop(1, 'rgba(255,255,255,0)');
	ctx.fillStyle = hl;
	ctx.beginPath();
	ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
	ctx.fill();

	// --- Edge rim — subtle darker stroke for definition ---
	ctx.strokeStyle = darken(b.color, 0.15);
	ctx.lineWidth = 0.6;
	ctx.globalAlpha = alpha * 0.4;
	ctx.beginPath();
	ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
	ctx.stroke();
	ctx.globalAlpha = alpha;

	// --- Knot at the base of the balloon ---
	const knotColor = darken(b.color, 0.2);
	ctx.fillStyle = knotColor;
	ctx.beginPath();
	ctx.moveTo(0, ry - 1);
	ctx.lineTo(-3, ry + 4);
	ctx.lineTo(0, ry + 2.5);
	ctx.lineTo(3, ry + 4);
	ctx.closePath();
	ctx.fill();

	ctx.restore();
}

function balloonTick(now: number): void {
	const dt = Math.min((now - balloonLast) / 1000, 0.05);
	balloonLast = now;
	if (!balloonCtx) return;
	balloonCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

	for (const b of balloons) {
		b.age += dt;
		b.x += b.drift * dt * 0.5;
		if (b.x < -b.size) b.x = window.innerWidth + b.size;
		if (b.x > window.innerWidth + b.size) b.x = -b.size;
		if (b.age <= b.dur) drawBalloon(balloonCtx, b);
	}

	balloons = balloons.filter((b) => b.age <= b.dur);
	if (balloons.length === 0) {
		balloonRafId = null;
		removeBalloonCanvas();
	} else {
		balloonRafId = requestAnimationFrame(balloonTick);
	}
}

/**
 * Rise illuminated, palette-coloured balloons from the bottom of the viewport
 * and let them drift/stick near the top edge — a non-blocking celebration layer
 * (pointer-events none, low z-index). Returns a cancel function that removes only
 * this batch of balloons.
 */
export function balloonRise(spec: BalloonSpec): () => void {
	ensureBalloonCanvas();
	const mine: Balloon[] = [];
	const { count, palette, duration } = spec;
	const dur = Math.max(duration / 1000, 0.4) + 1.4;
	const top = 24;

	for (let i = 0; i < count; i++) {
		const size = rand(26, 44);
		const b: Balloon = {
			x: rand(0.06, 0.94) * window.innerWidth,
			startY: window.innerHeight + rand(10, 90),
			targetY: top + rand(0, Math.max(24, window.innerHeight * 0.12)) + size,
			size,
			color: palette[i % palette.length],
			age: 0,
			dur,
			riseDur: rand(0.7, 1.1),
			wobbleAmp: rand(5, 11),
			wobbleFreq: rand(0.8, 1.6),
			phase: rand(0, Math.PI * 2),
			sway: rand(1.2, 2.0),
			drift: rand(-6, 6)
		};
		mine.push(b);
		balloons.push(b);
	}

	if (balloonRafId === null) {
		balloonLast = performance.now();
		balloonRafId = requestAnimationFrame(balloonTick);
	}

	return () => {
		balloons = balloons.filter((q) => !mine.includes(q));
		if (balloons.length === 0) {
			if (balloonRafId !== null) cancelAnimationFrame(balloonRafId);
			balloonRafId = null;
			removeBalloonCanvas();
		}
	};
}
