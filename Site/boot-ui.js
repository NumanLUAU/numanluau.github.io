/* the splash's loading indicator and progress bar (see boot-draw.js for the drawing). it runs on its own while the page is still
   loading, on a worker thread (boot.worker.js) so it never stutters while the page builds itself behind it. the page reports
   progress through window.__boot (index.html): __boot.real = 0..1 (what is loaded), __boot.finish(callback) = run the bar to the end,
   then call back. without OffscreenCanvas the same drawing runs on the main thread instead. */
import { createLoader } from './boot-draw.js';

const boot = document.getElementById('boot');
const icon = document.getElementById('boot-icon');
const bar = document.getElementById('boot-bar');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = window.__boot || (window.__boot = { real: 0, ended: false, onEnd: null });

if (boot && icon && bar) {
	const cs = getComputedStyle(boot);
	const read = name => cs.getPropertyValue(name).trim() || '#d0bcff';
	const colors = () => ({ onc: read('--b-onc'), primary: read('--b-primary') });
	const dpr = Math.min(devicePixelRatio || 1, 2);
	const barWidth = () => Math.round(bar.getBoundingClientRect().width || 240);
	let arrived = false;
	let stopLoader = () => {};

	const arrive = () => {
		if (arrived) {
			return;
		}

		arrived = true;
		const done = state.onEnd;
		state.onEnd = null;
		done?.();

		// the loader keeps moving while the splash fades away (about a second), then stops for good.
		setTimeout(() => stopLoader(), 1400);
	};

	// the first frame of the loader, drawn at once on a stand-in canvas (the worker needs a moment to start)
	const stand = document.getElementById('boot-icon-ph');
	const dismiss = () => {
		if (stand && !stand.classList.contains('gone')) {
			stand.classList.add('gone');
			setTimeout(() => stand.remove(), 260);
		}
	};

	if (stand) {
		createLoader({ icon: stand, bar: document.createElement('canvas'), colors: colors(), dpr, reduce, barWidth: 240 }).frame(0);
	}

	let worker = null;

	// the canvas can only be handed over once: the worker gets both, or the main thread keeps both.
	if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in HTMLCanvasElement.prototype) {
		try {
			worker = new Worker(new URL('./boot.worker.js', import.meta.url), { type: 'module' });
			const offIcon = icon.transferControlToOffscreen();
			const offBar = bar.transferControlToOffscreen();

			worker.postMessage({ type: 'init', icon: offIcon, bar: offBar, colors: colors(), dpr, reduce, barWidth: barWidth() }, [offIcon, offBar]);
			worker.onmessage = event => {
				if (event.data.type === 'ready') {
					dismiss();
				} else if (event.data.type === 'done') {
					arrive();
				}
			};
			worker.onerror = () => console.error('boot worker failed');
			stopLoader = () => {
				worker.postMessage({ type: 'stop' });
				setTimeout(() => worker.terminate(), 100);
			};

			// the page's progress goes to the worker the moment it changes (and every 100 ms as a safety net)
			let sent = '';
			const send = () => {
				const next = `${state.real}|${state.ended}`;

				if (next !== sent) {
					sent = next;
					worker.postMessage({ type: 'state', real: state.real, ended: state.ended });
				}
			};

			for (const name of ['progress', 'finish']) {
				const original = state[name];

				if (typeof original === 'function') {
					state[name] = (...args) => {
						const result = original.apply(state, args);
						send();

						return result;
					};
				}
			}

			setInterval(send, 100);
			addEventListener('resize', () => worker.postMessage({ type: 'resize', barWidth: barWidth() }));
			// the colours can change when the theme does
			new MutationObserver(() => worker.postMessage({ type: 'colors', colors: colors() })).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
			send();
		} catch (error) {
			console.error('boot worker', error);
			worker = null;
		}
	}

	if (!worker) {
		const loader = createLoader({ icon, bar, colors: colors(), dpr, reduce, barWidth: barWidth() });
		addEventListener('resize', () => loader.resize(barWidth()));

		let stopped = false;
		stopLoader = () => {
			stopped = true;
		};

		const frame = now => {
			loader.set(state.real, state.ended);
			const finished = loader.frame(now);
			dismiss();

			if (finished) {
				arrive();
			}

			if (boot.isConnected && !stopped) {
				requestAnimationFrame(frame);
			}
		};

		requestAnimationFrame(frame);
	}
}
