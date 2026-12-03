// Draws the drifting shapes, the cursor cookie and its trail on a worker thread (OffscreenCanvas).
//
// the page's main thread is busy with layout, videos and the tab animations. anything drawn there drops frames when that
// happens. here the canvases are drawn by this worker, so the cookie keeps gliding at the full refresh rate of the screen
// no matter what the page is doing. the page only sends small messages (pointer position, colours, size).

import { SHAPE_PATHS } from './shape-paths.js';

const TAU = Math.PI * 2;

// the shapes are the real Material shape outlines (Site/shape-paths.js, 380 x 380 SVG paths), shrunk to a unit radius around (0, 0):
// the cursor cookie, the trail and the drifting shapes all draw these. SHAPES[0] is the cookie.
const SHAPE_NAMES = ['9-sided-cookie', 'flower', 'sunny', 'soft-burst', 'puffy', '6-sided-cookie'];
const UNIT = new DOMMatrix([1 / 190, 0, 0, 1 / 190, -1, -1]);

const SHAPES = SHAPE_NAMES.map(name => {
	const path = new Path2D();
	path.addPath(new Path2D(SHAPE_PATHS[name]), UNIT);

	return path;
});

let back = null;
let top = null;
let backCtx = null;
let topCtx = null;
let width = 0;
let height = 0;
let backScale = 1;
let topScale = 1;
let palette = ['#888'];
let touch = false;
let paused = false;
let lite = false;

// the trail never has more than this many bits alive at once (keeps the cursor light on slow computers)
const MAX_TRAIL = 12;

const pointer = { x: -999, y: -999, active: false, down: false, over: false };
const follower = { x: -999, y: -999, scale: 1, target: 1, spin: 0, fade: 0 };
const trail = [];
const rings = [];
let ambient = [];
let named = {};
let blobsOn = true;
let still = false;

// >> the big soft shapes behind the page. they used to be md-shape elements (animated, restyled on every cursor move);
// now they are drawn here: a slow turn, and they drift against the pointer (parallax) with a little spring.
// size is clamp(min, vw * width, max); x / y are fractions of the screen; depth is how far they move (px at the screen's edge).
const BLOBS = [
	{ shape: 'sunny', color: 'primaryContainer', min: 220, vw: 0.34, max: 420, x: -0.06, y: -0.04, depth: 26, period: 80, alpha: 0.32 },
	{ shape: 'flower', color: 'tertiaryContainer', min: 160, vw: 0.24, max: 300, x: 0.82, y: 0.08, depth: -34, period: 64, alpha: 0.34 },
	{ shape: '9-sided-cookie', color: 'secondaryContainer', min: 200, vw: 0.30, max: 380, x: 0.72, y: 0.62, depth: 22, period: 90, alpha: 0.30 },
	{ shape: 'soft-burst', color: 'primaryContainer', min: 120, vw: 0.16, max: 200, x: 0.06, y: 0.70, depth: -42, period: 54, alpha: 0.32 },
	{ shape: 'puffy', color: 'tertiaryContainer', min: 90, vw: 0.12, max: 150, x: 0.44, y: 0.88, depth: 30, period: 72, alpha: 0.28 },
];

const BLOB_PATHS = Object.fromEntries(Object.entries(SHAPE_PATHS).map(([name, d]) => [name, new Path2D(d)]));
const parallax = { x: 0, y: 0, tx: 0, ty: 0 };
let travelled = 0;
let lastX = null;
let lastY = null;
let spacing = 34;
let trailOn = true;

// a shape with a soft glow around it, drawn once and then stamped: cheap, and much prettier than a flat fill.
const sprites = new Map();

function sprite(shapeIndex, color) {
	const key = shapeIndex + color;
	let image = sprites.get(key);

	if (!image) {
		image = new OffscreenCanvas(96, 96);
		const g = image.getContext('2d');
		g.translate(48, 48);
		g.scale(20, 20);
		g.shadowColor = color;
		g.shadowBlur = 20;
		g.fillStyle = color;
		g.fill(SHAPES[shapeIndex]);
		sprites.set(key, image);
	}

	return image;
}

function makeParticle(initial) {
	const size = 7 + Math.random() * 13;

	return {
		x: Math.random() * width,
		y: initial ? Math.random() * height : height + size * 2,
		bx: (Math.random() - 0.5) * 0.45,
		by: -(0.12 + Math.random() * 0.4),
		vx: 0,
		vy: 0,
		size,
		rot: Math.random() * TAU,
		spin: (Math.random() - 0.5) * 0.02,
		shape: Math.floor(Math.random() * SHAPES.length),
		color: Math.floor(Math.random() * palette.length),
		alpha: 0.16 + Math.random() * 0.26,
		phase: Math.random() * TAU,
	};
}

function makeAmbient() {
	const count = touch ? 6 : Math.min(12, Math.round((width * height) / 100000) + 5);
	ambient = Array.from({ length: lite ? Math.ceil(count / 2) : count }, () => makeParticle(true));
}

function spawnTrail(x, y, dx, dy) {
	if (trail.length >= MAX_TRAIL) {
		trail.shift();
	}

	trail.push({
		x: x + (Math.random() - 0.5) * 6,
		y: y + (Math.random() - 0.5) * 6,
		vx: -dx * 0.04 + (Math.random() - 0.5) * 0.7,
		vy: -dy * 0.04 + (Math.random() - 0.5) * 0.7 + 0.18,
		size: 4 + Math.random() * 7,
		rot: Math.random() * TAU,
		spin: (Math.random() - 0.5) * 0.18,
		shape: Math.floor(Math.random() * SHAPES.length),
		color: Math.floor(Math.random() * Math.min(3, palette.length)),
		life: 0,
		max: 480 + Math.random() * 420,
	});
}

// >> drawing

function drawBlobs(now) {
	for (const blob of BLOBS) {
		const size = Math.min(blob.max, Math.max(blob.min, blob.vw * width));
		const angle = ((now / 1000) / blob.period) * TAU;
		const cx = blob.x * width + size / 2 + parallax.x * blob.depth;
		const cy = blob.y * height + size / 2 + parallax.y * blob.depth;
		const k = (size / 380) * backScale;
		const cos = Math.cos(angle) * k;
		const sin = Math.sin(angle) * k;

		backCtx.setTransform(cos, sin, -sin, cos, cx * backScale - (cos * 190 - sin * 190), cy * backScale - (sin * 190 + cos * 190));
		backCtx.globalAlpha = blob.alpha;
		backCtx.fillStyle = named[blob.color] || palette[0];
		backCtx.fill(BLOB_PATHS[blob.shape]);
	}

	backCtx.globalAlpha = 1;
}

function drawAmbient(dt, now) {
	backCtx.setTransform(1, 0, 0, 1, 0, 0);
	backCtx.clearRect(0, 0, back.width, back.height);

	if (blobsOn) {
		drawBlobs(now);
	}

	for (const p of ambient) {
		p.phase += 0.012 * dt;
		p.vx += (p.bx + Math.sin(p.phase) * 0.12 - p.vx) * 0.03 * dt;
		p.vy += (p.by - p.vy) * 0.03 * dt;

		// pushed away by the pointer
		if (pointer.active) {
			const dx = p.x - pointer.x;
			const dy = p.y - pointer.y;
			const dist = Math.hypot(dx, dy) || 1;

			if (dist < 150) {
				const force = ((1 - dist / 150) ** 2) * 1.5 * dt;
				p.vx += (dx / dist) * force;
				p.vy += (dy / dist) * force;
			}
		}

		p.x += p.vx * dt;
		p.y += p.vy * dt;
		p.rot += p.spin * dt;

		if (p.y < -p.size * 2 || p.x < -60 || p.x > width + 60) {
			Object.assign(p, makeParticle(false), { x: Math.random() * width });
		}

		const half = p.size * 2.4 * backScale;
		const cos = Math.cos(p.rot);
		const sin = Math.sin(p.rot);

		backCtx.setTransform(cos, sin, -sin, cos, p.x * backScale, p.y * backScale);
		backCtx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 2.2));
		backCtx.drawImage(sprite(p.shape, palette[p.color % palette.length]), -half, -half, half * 2, half * 2);
	}

	backCtx.setTransform(1, 0, 0, 1, 0, 0);
	backCtx.globalAlpha = 1;
}

let topDirty = false;

function drawTop(dt, dtMs) {
	const drawing = trail.length || rings.length || (pointer.active && !touch) || follower.fade > 0.01;

	if (!drawing && !topDirty) {
		return;
	}

	topCtx.setTransform(1, 0, 0, 1, 0, 0);
	topCtx.clearRect(0, 0, top.width, top.height);
	topDirty = Boolean(drawing);

	// the trail: faint little shapes that fall off the cursor
	for (let i = trail.length - 1; i >= 0; i--) {
		const t = trail[i];
		t.life += dtMs;

		if (t.life >= t.max) {
			trail.splice(i, 1);
			continue;
		}

		const k = 1 - t.life / t.max;
		t.x += t.vx * dt;
		t.y += t.vy * dt;
		t.vy += 0.012 * dt;
		t.rot += t.spin * dt;

		const size = t.size * (0.35 + 0.65 * k) * topScale;
		const cos = Math.cos(t.rot) * size;
		const sin = Math.sin(t.rot) * size;

		topCtx.setTransform(cos, sin, -sin, cos, t.x * topScale, t.y * topScale);
		topCtx.globalAlpha = 0.34 * k * k;
		topCtx.fillStyle = palette[t.color % palette.length];
		topCtx.fill(SHAPES[t.shape]);
	}

	// the click rings
	topCtx.setTransform(topScale, 0, 0, topScale, 0, 0);

	for (let i = rings.length - 1; i >= 0; i--) {
		const ring = rings[i];
		ring.life += dtMs;

		if (ring.life >= ring.max) {
			rings.splice(i, 1);
			continue;
		}

		const k = ring.life / ring.max;
		topCtx.globalAlpha = (1 - k) * 0.4;
		topCtx.strokeStyle = palette[0];
		topCtx.lineWidth = 3 * (1 - k) + 0.5;
		topCtx.beginPath();
		topCtx.arc(ring.x, ring.y, 8 + k * 46, 0, TAU);
		topCtx.stroke();
	}

	// the cookie: it sits behind the pointer on a soft spring, stretches the way it moves and spins
	const want = pointer.active && !touch ? 1 : 0;
	follower.fade += (want - follower.fade) * Math.min(1, 0.22 * dt);

	if (follower.fade > 0.01 && follower.x > -500) {
		const lag = 1 - Math.pow(0.0009, dt / 16);
		const vx = (pointer.x - follower.x) * lag;
		const vy = (pointer.y - follower.y) * lag;
		follower.x += vx;
		follower.y += vy;
		follower.scale += (follower.target - follower.scale) * 0.2 * dt;
		follower.spin += (Math.hypot(vx, vy) * 0.02 + 0.012) * dt;

		const speed = Math.hypot(vx, vy);
		const stretch = 1 + Math.min(speed * 0.05, 0.7);
		const heading = Math.atan2(vy, vx);
		const radius = 8 * follower.scale;
		const fade = follower.fade;

		// soft halo
		topCtx.setTransform(topScale, 0, 0, topScale, 0, 0);
		const halo = topCtx.createRadialGradient(follower.x, follower.y, 0, follower.x, follower.y, radius * 3.2);
		halo.addColorStop(0, `${palette[0]}55`);
		halo.addColorStop(1, `${palette[0]}00`);
		topCtx.globalAlpha = fade;
		topCtx.fillStyle = halo;
		topCtx.beginPath();
		topCtx.arc(follower.x, follower.y, radius * 3.2, 0, TAU);
		topCtx.fill();

		// the cookie itself
		const a = follower.spin - heading;
		const cr = Math.cos(heading);
		const sr = Math.sin(heading);
		// rotate(heading) · scale(stretch, 1/stretch) · rotate(spin - heading) · scale(radius)
		const m11 = stretch * Math.cos(a);
		const m12 = stretch * Math.sin(a);
		const m21 = -Math.sin(a) / stretch;
		const m22 = Math.cos(a) / stretch;
		const A = (cr * m11 - sr * m12) * radius * topScale;
		const B = (sr * m11 + cr * m12) * radius * topScale;
		const C = (cr * m21 - sr * m22) * radius * topScale;
		const D = (sr * m21 + cr * m22) * radius * topScale;

		topCtx.setTransform(A, B, C, D, follower.x * topScale, follower.y * topScale);
		topCtx.globalAlpha = (pointer.over ? 0.35 : 0.9) * fade;
		topCtx.fillStyle = palette[0];
		topCtx.fill(SHAPES[0]);

		if (pointer.over) {
			topCtx.setTransform(topScale, 0, 0, topScale, 0, 0);
			topCtx.globalAlpha = 0.7 * fade;
			topCtx.strokeStyle = palette[0];
			topCtx.lineWidth = 2;
			topCtx.beginPath();
			topCtx.arc(follower.x, follower.y, radius * 1.25, 0, TAU);
			topCtx.stroke();
		}
	}

	topCtx.setTransform(1, 0, 0, 1, 0, 0);
	topCtx.globalAlpha = 1;
}

// >> loop: the cookie and the trail are drawn on every frame, the drifting shapes (slow, soft) on every other one.

let last = 0;
let lastBack = 0;
let running = false;
let slow = 0;
let level = 0;

function frame(now) {
	if (!running) {
		return;
	}

	schedule();

	if (paused) {
		last = now;

		return;
	}

	const dtMs = Math.min(now - last || 16.7, 60);
	const dt = dtMs / 16.67;
	last = now;

	// a slow computer: fewer shapes, then no trail.
	slow += dtMs > 40 ? 1 : -0.4;
	slow = Math.max(0, slow);

	if (slow > 40 && level < 2) {
		level++;
		slow = 0;
		ambient.length = Math.ceil(ambient.length / 2);
		spacing = 60;

		if (level === 2) {
			trailOn = false;
		}
	}

	// the blobs follow the pointer with a soft spring. while they are still moving the layer is redrawn every frame, otherwise 30 times a second.
	const moving = Math.abs(parallax.tx - parallax.x) > 0.0005 || Math.abs(parallax.ty - parallax.y) > 0.0005;

	if (moving) {
		const k = 1 - Math.pow(0.94, dt);
		parallax.x += (parallax.tx - parallax.x) * k;
		parallax.y += (parallax.ty - parallax.y) * k;
	}

	if (moving || now - lastBack >= 30) {
		drawAmbient(Math.min((now - lastBack) / 16.67, 4), now);
		lastBack = now;
	}

	drawTop(dt, dtMs);
}

// reduced motion: the blobs are drawn once and nothing moves.
function drawStill() {
	backCtx.setTransform(1, 0, 0, 1, 0, 0);
	backCtx.clearRect(0, 0, back.width, back.height);

	if (blobsOn) {
		drawBlobs(0);
	}
}

function schedule() {
	if (self.requestAnimationFrame) {
		self.requestAnimationFrame(frame);
	} else {
		setTimeout(() => frame(performance.now()), 16);
	}
}

function start() {
	if (!running) {
		running = true;
		last = performance.now();
		schedule();
	}
}

function resize(m) {
	width = m.width;
	height = m.height;
	backScale = 0.5;   // soft shapes and glows: half resolution is invisible and a quarter of the memory
	topScale = Math.min(m.dpr, 2);
	back.width = Math.max(1, Math.round(width * backScale));
	back.height = Math.max(1, Math.round(height * backScale));
	top.width = Math.max(1, Math.round(width * topScale));
	top.height = Math.max(1, Math.round(height * topScale));
}

self.onmessage = event => {
	const m = event.data;

	switch (m.type) {
		case 'init':
			back = m.back;
			top = m.top;
			backCtx = back.getContext('2d');
			topCtx = top.getContext('2d');
			palette = m.palette;
			named = m.named || {};
			blobsOn = m.shapes !== false;
			still = Boolean(m.still);
			touch = m.touch;
			lite = m.lite;
			trailOn = !touch;
			resize(m);
			makeAmbient();

			if (still) {
				ambient = [];
				drawStill();
			} else {
				start();
			}

			break;

		case 'resize':
			resize(m);

			if (still) {
				drawStill();
			}

			break;

		case 'palette':
			palette = m.palette;
			named = m.named || named;
			sprites.clear();

			if (still) {
				drawStill();
			}

			break;

		case 'move': {
			if (!pointer.active || follower.x < -500) {
				follower.x = m.x;
				follower.y = m.y;
				lastX = null;
			}

			pointer.x = m.x;
			pointer.y = m.y;
			parallax.tx = m.x / width - 0.5;
			parallax.ty = m.y / height - 0.5;
			pointer.active = true;
			pointer.over = m.over;
			follower.target = pointer.down ? 0.7 : pointer.over ? 2.3 : 1;

			if (trailOn && lastX !== null) {
				const dx = m.x - lastX;
				const dy = m.y - lastY;
				travelled += Math.hypot(dx, dy);

				// one bit per `spacing` pixels, placed along the way the pointer went (a fast flick leaves an even line, never a burst)
				const length = Math.hypot(dx, dy);

				while (travelled > spacing && length > 0) {
					travelled -= spacing;
					const along = Math.max(0, 1 - travelled / length);

					spawnTrail(lastX + dx * along, lastY + dy * along, dx, dy);
				}
			}

			lastX = m.x;
			lastY = m.y;
			break;
		}

		case 'down':
			pointer.down = true;
			follower.target = 0.7;

			if (rings.length < 6) {
				rings.push({ x: m.x, y: m.y, life: 0, max: 520 });
			}

			break;

		case 'up':
			pointer.down = false;
			follower.target = pointer.over ? 2.3 : 1;
			break;

		case 'leave':
			pointer.active = false;
			lastX = lastY = null;
			break;

		case 'pause':
			paused = m.on;
			break;

		default:
			break;
	}
};
