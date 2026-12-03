// The drifting glowing shapes behind the page, the cursor cookie that follows the pointer, and its faint trail.
//
// all of it is drawn by a worker thread (Site/fx.worker.js, OffscreenCanvas), so it keeps the full refresh rate of the screen
// even while the page is busy switching tabs or opening a card. this file only sends the worker small messages.
// it switches itself off for reduced motion, and where a browser has no OffscreenCanvas it simply does nothing.

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

const INTERACTIVE = 'a, button, [role="button"], [role="radio"], md-button, md-icon-button, md-chip, md-fab, md-card[interactive], .avatar, .ch, .work-card, input, label, summary';

// any css colour -> #rrggbb (the worker adds alpha to it)
const probe = document.createElement('canvas').getContext('2d');

function hex(color) {
	probe.fillStyle = '#888888';
	probe.fillStyle = color;

	return probe.fillStyle;
}

export function initFx({ colors, shapes = true }) {
	const supported = typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined' && 'transferControlToOffscreen' in HTMLCanvasElement.prototype;

	if (!supported) {
		return { refresh() {} };
	}

	const root = document.documentElement;
	const touch = !finePointer.matches;

	const still = reducedMotion.matches;

	const named = () => {
		const c = colors();
		const out = {};

		for (const key of Object.keys(c)) {
			if (c[key]) {
				out[key] = hex(c[key]);
			}
		}

		return out;
	};

	const palette = () => {
		const c = colors();
		const list = [c.primary, c.tertiary, c.secondary, c.primaryContainer, c.tertiaryContainer, c.secondaryContainer].filter(Boolean).map(hex);

		return list.length ? list : ['#888888'];
	};

	const makeCanvas = id => {
		const canvas = document.createElement('canvas');
		canvas.id = id;
		canvas.className = 'fx-canvas';
		canvas.setAttribute('aria-hidden', 'true');

		return canvas;
	};

	const back = makeCanvas('fx-back');
	const top = makeCanvas('fx-top');
	const backdrop = document.getElementById('backdrop');

	if (backdrop) {
		backdrop.after(back);
	} else {
		document.body.prepend(back);
	}

	document.body.append(top);

	let worker;

	try {
		worker = new Worker(new URL('./fx.worker.js', import.meta.url), { type: 'module' });
	} catch (error) {
		console.error('fx worker', error);
		back.remove();
		top.remove();

		return { refresh() {} };
	}

	const size = () => ({ width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1 });
	const offBack = back.transferControlToOffscreen();
	const offTop = top.transferControlToOffscreen();

	worker.postMessage({
		type: 'init',
		back: offBack,
		top: offTop,
		palette: palette(),
		named: named(),
		shapes,
		still,
		touch,
		lite: (navigator.hardwareConcurrency || 4) <= 2 || navigator.connection?.saveData === true,
		...size(),
	}, [offBack, offTop]);

	worker.onerror = event => console.error('fx worker', event.message);

	window.addEventListener('resize', () => worker.postMessage({ type: 'resize', ...size() }), { passive: true });

	// >> the pointer: only positions are sent. pointer events are batched to one message per frame, using the coalesced points.
	if (!touch && !still) {
		let lastTarget = null;
		let over = false;
		let pending = null;
		let queued = false;

		const flush = () => {
			queued = false;

			if (pending) {
				worker.postMessage({ type: 'move', x: pending.x, y: pending.y, over });
				pending = null;
			}
		};

		window.addEventListener('pointermove', event => {
			if (event.pointerType === 'touch') {
				return;
			}

			if (event.target !== lastTarget) {
				lastTarget = event.target;
				over = Boolean(event.target.closest?.(INTERACTIVE));
			}

			pending = { x: event.clientX, y: event.clientY };

			if (!queued) {
				queued = true;
				queueMicrotask(flush);
			}
		}, { passive: true });

		window.addEventListener('pointerdown', event => {
			if (event.pointerType !== 'touch') {
				worker.postMessage({ type: 'down', x: event.clientX, y: event.clientY });
			}
		}, { passive: true });

		window.addEventListener('pointerup', () => worker.postMessage({ type: 'up' }), { passive: true });
		root.addEventListener('pointerleave', () => worker.postMessage({ type: 'leave' }));
	}

	// nobody can see the canvases while a dialog is open (or the tab is hidden): the worker stops drawing.
	let paused = false;

	const setPaused = value => {
		if (value !== paused) {
			paused = value;
			worker.postMessage({ type: 'pause', on: value });
		}
	};

	new MutationObserver(() => setPaused(root.classList.contains('modal-open') || document.hidden)).observe(root, { attributes: true, attributeFilter: ['class'] });
	document.addEventListener('visibilitychange', () => setPaused(root.classList.contains('modal-open') || document.hidden));

	return {
		refresh() {
			worker.postMessage({ type: 'palette', palette: palette(), named: named() });
		},
	};
}
