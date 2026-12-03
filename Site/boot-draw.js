/* the drawing of the splash's loading indicator and progress bar: the Material 3 Expressive "contained" loading indicator (a shape
   that morphs through seven shapes on a spring while it turns) and a wavy determinate bar. same loader as the Towards Creative Art
   site; the shape data + timing are the md3e-web ones (m3-loader-data.js).

   this file only draws. it runs in a worker (boot.worker.js) so the splash keeps moving while the page builds itself behind it;
   boot-ui.js runs the same code on the main thread when a browser has no OffscreenCanvas. */
import { SCALE, MORPHS } from './m3-loader-data.js';

const STEP_MS = 650, MORPH_MS = 297, ROT_PERIOD = 4666, STEP_DEG = 90;   // timing of the Material loading indicator
const ISIZE = 96;
const BH = 16;

// damped spring 0 -> 1 (damping .6, stiffness 200): what makes each morph overshoot a little
const spring = t => {
	const z = 0.6, w0 = Math.sqrt(200), wd = w0 * Math.sqrt(1 - z * z);
	return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
};

const mix = ([a, b], e) => a.map((row, s) => row.map((n, o) => n + (b[s][o] - n) * e));

export function createLoader({ icon, bar, colors, dpr, reduce, barWidth }) {
	const ictx = icon.getContext('2d');
	const bctx = bar.getContext('2d');
	let BW = barWidth || 240;
	let shown = 0;
	let creep = 0.03;
	let last = null;
	let start = null;
	let endedAt = 0;
	const goal = { real: 0, ended: false };

	const size = width => {
		icon.width = ISIZE * dpr;
		icon.height = ISIZE * dpr;
		BW = Math.max(60, Math.round(width || BW));
		bar.width = BW * dpr;
		bar.height = BH * dpr;
	};

	size(BW);

	function drawIcon(now) {
		const v = Math.max(0, now - start);
		const step = Math.floor(v / STEP_MS);
		const into = v - step * STEP_MS;
		const morph = MORPHS[step % MORPHS.length];
		const p = reduce ? 1 : into >= MORPH_MS ? 1 : spring(Math.min(1, into / STEP_MS) * (STEP_MS / 1000));
		const angle = reduce ? 0 : (((v % ROT_PERIOD) / ROT_PERIOD) * 360 + (step + 1 + p) * STEP_DEG) * (Math.PI / 180);
		const shape = mix(morph, p);
		let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;

		for (const b of shape) {
			for (let i = 0; i < 8; i += 2) {
				x0 = Math.min(x0, b[i]); x1 = Math.max(x1, b[i]);
				y0 = Math.min(y0, b[i + 1]); y1 = Math.max(y1, b[i + 1]);
			}
		}

		const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, k = ISIZE * SCALE;
		ictx.setTransform(1, 0, 0, 1, 0, 0);
		ictx.clearRect(0, 0, icon.width, icon.height);
		ictx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ictx.translate(ISIZE / 2, ISIZE / 2);
		ictx.rotate(angle);
		ictx.fillStyle = colors.onc;
		ictx.beginPath();
		ictx.moveTo((shape[0][0] - cx) * k, (shape[0][1] - cy) * k);

		for (const b of shape) {
			ictx.bezierCurveTo((b[2] - cx) * k, (b[3] - cy) * k, (b[4] - cx) * k, (b[5] - cy) * k, (b[6] - cx) * k, (b[7] - cy) * k);
		}

		ictx.closePath();
		ictx.fill();
	}

	// wavy determinate bar: a moving sine wave for the part that is done, a flat rounded track for the rest, a dot at the end
	function drawBar(now) {
		const W = BW, H = BH, mid = H / 2, amp = 3, wl = 40, sw = 4, gap = 6, dot = 2;
		bctx.setTransform(1, 0, 0, 1, 0, 0);
		bctx.clearRect(0, 0, bar.width, bar.height);
		bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		bctx.lineCap = 'round';
		bctx.lineJoin = 'round';
		bctx.lineWidth = sw;

		const xa = Math.max(sw, shown * (W - sw)) + sw / 2;
		const phase = reduce ? 0 : (now / 1000) * 46;
		bctx.strokeStyle = colors.primary;
		bctx.beginPath();

		for (let x = sw / 2; x <= xa; x += 1.5) {
			const taper = Math.min(1, (x - sw / 2) / 14);              // flatten the very start so the round cap sits cleanly
			const y = mid + Math.sin(((x - phase) / wl) * Math.PI * 2) * amp * taper;
			x === sw / 2 ? bctx.moveTo(x, y) : bctx.lineTo(x, y);
		}

		bctx.stroke();

		if (xa + gap < W - sw - dot * 2) {                              // the rest of the track + a dot at the end
			bctx.globalAlpha = 0.24;
			bctx.beginPath();
			bctx.moveTo(xa + gap, mid);
			bctx.lineTo(W - sw - dot * 2 - 2, mid);
			bctx.stroke();
			bctx.globalAlpha = 1;
			bctx.fillStyle = colors.primary;
			bctx.beginPath();
			bctx.arc(W - dot - 1, mid, dot, 0, Math.PI * 2);
			bctx.fill();
		}
	}

	return {
		resize: size,

		set(real, ended) {
			goal.real = real;
			goal.ended = ended;
		},

		colors(next) {
			Object.assign(colors, next);
		},

		// draws one frame. returns true once the bar has run to the end (after the page said it is ready).
		frame(now) {
			if (start === null) {
				start = last = now;
			}

			const dt = Math.min(0.1, (now - last) / 1000);
			last = now;

			// the bar never stands still: it creeps along until something is reported, then glides to the real progress.
			creep = Math.min(0.3, creep + dt * 0.08);
			const target = goal.ended ? 1 : goal.real > 0 ? Math.max(goal.real * 0.97 + 0.03, creep * 0.5) : creep;
			shown += (target - shown) * (1 - Math.exp(-dt * 5));

			drawIcon(now);
			drawBar(now);

			if (goal.ended && !endedAt) {
				endedAt = now;
			}

			// arrived (or it has been waiting for a second: never get stuck): hand over.
			if (goal.ended && (shown > 0.985 || now - endedAt > 1000)) {
				shown = 1;
				drawBar(now);

				return true;
			}

			return false;
		},
	};
}
