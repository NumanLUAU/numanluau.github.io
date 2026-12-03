// Draws the splash's loader and bar on a worker thread, so they keep moving smoothly while the page builds itself.
import { createLoader } from './boot-draw.js';

let loader = null;
let running = false;
let told = false;
let arrived = false;

const schedule = () => (self.requestAnimationFrame ? self.requestAnimationFrame(frame) : setTimeout(() => frame(performance.now()), 16));

function frame(now) {
	if (!running) {
		return;
	}

	const finished = loader.frame(now);

	if (!told) {
		told = true;
		self.postMessage({ type: 'ready' });
	}

	// when the bar has arrived the page is told once, but the cookie keeps turning and the bar keeps waving until the page says stop
	// (the splash is still fading out for a moment: it must not freeze before it is gone).
	if (finished && !arrived) {
		arrived = true;
		self.postMessage({ type: 'done' });
	}

	schedule();
}

self.onmessage = event => {
	const m = event.data;

	if (m.type === 'init') {
		loader = createLoader({ icon: m.icon, bar: m.bar, colors: m.colors, dpr: m.dpr, reduce: m.reduce, barWidth: m.barWidth });
		running = true;
		schedule();
	} else if (m.type === 'state') {
		loader?.set(m.real, m.ended);
	} else if (m.type === 'resize') {
		loader?.resize(m.barWidth);
	} else if (m.type === 'stop') {
		running = false;
	} else if (m.type === 'colors') {
		loader?.colors(m.colors);
	}
};
