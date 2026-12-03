// Material 3 Expressive portfolio.
// everything shown comes from the Config folder (plus Work / Reviews). edit it with the editor, or by hand.

const CONFIG_DIR = 'Config';
const THEME_STORE = 'portfolio-theme-v1';

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.m4v'];
const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];

// the 35 md3e shapes that look good as avatars / icon blobs.
const FACE_SHAPES = ['9-sided-cookie', 'sunny', 'soft-burst', 'flower', '6-sided-cookie', 'puffy', '4-sided-cookie', 'very-sunny', '12-sided-cookie', 'clam-shell', 'pentagon', '4-leaf-clover'];
const BLOB_SHAPES = ['sunny', 'flower', '9-sided-cookie', 'soft-burst', 'puffy', '4-leaf-clover', 'very-sunny'];
const CONFETTI_SHAPES = ['sunny', 'flower', 'soft-burst', 'heart', '4-leaf-clover', 'puffy', 'pill', '6-sided-cookie'];

const TONES = ['primary', 'surface', 'tertiary', 'secondary'];

const TYPE_ICONS = { page: 'person', work: 'play_circle', reviews: 'reviews', contact: 'alternate_email' };

// (keyword in a heading) -> icon, so pages look right even without an "icon" in the json.
const HEADING_ICONS = [
	[/about|profile|bio/i, 'person'],
	[/strength|skill/i, 'bolt'],
	[/weak|limit/i, 'warning_amber'],
	[/practice|code|standard/i, 'code'],
	[/hour|avail|time|schedule/i, 'schedule'],
	[/requirement/i, 'checklist'],
	[/document|design/i, 'description'],
	[/structure|workflow|process/i, 'dashboard'],
	[/scope|change/i, 'tune'],
	[/communicat|contact|message/i, 'forum'],
	[/commission/i, 'work'],
	[/part-?time/i, 'schedule'],
	[/task/i, 'task_alt'],
	[/month/i, 'calendar_month'],
	[/deadline/i, 'timer'],
	[/paypal|payment|price|pricing|cost|robux/i, 'payments'],
	[/confirm/i, 'check_circle'],
];

const FALLBACK_ICONS = ['auto_awesome', 'star', 'favorite', 'bolt', 'palette', 'extension'];

// brand icons. anything else is an image path, or a material symbol name.
const ICONS = {
	discord: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z',
	x: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
	github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
	youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
	email: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
	link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
};

// the roblox logo: a tilted square with a square hole.
ICONS.roblox = 'M4.52 1.7 22.3 4.52 19.48 22.3 1.7 19.48ZM9.51 8.57 8.57 14.49 14.49 15.43 15.43 9.51Z';
ICONS.twitter = ICONS.x;

const SEED_PRESETS = [
	['#6750A4', 'Violet'], ['#00639B', 'Ocean'], ['#006A60', 'Teal'], ['#386A20', 'Forest'],
	['#7D5700', 'Amber'], ['#C2410C', 'Ember'], ['#BA1A1A', 'Cherry'], ['#B4236A', 'Berry'],
];

const PALETTE_STYLES = [
	['tonal-spot', 'Tonal spot'], ['expressive', 'Expressive'], ['vibrant', 'Vibrant'],
	['neutral', 'Neutral'], ['rainbow', 'Rainbow'], ['fruit-salad', 'Fruit salad'], ['monochrome', 'Mono'],
];

let md3 = null;
let site = {};
let seo = {};
let tabList = [];
let theme = {};
let activeId = null;
const loadedTabs = new Set();
const tabPromises = new Map();

// everything is fetched while the boot splash is up, so every tab opens instantly.
const data = { pages: new Map(), reviews: null, work: null, contacts: null };
const WORK_STORE = 'portfolio-work-view-v1';

const $ = (selector, root = document) => root.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// >> helpers

// fetches a json file, returns the fallback if it is missing.
async function fetchJson(path, fallback) {
	try {
		const response = await fetch(path, { cache: 'no-cache' });

		if (!response.ok) {
			return fallback;
		}

		return await response.json();
	} catch (error) {
		return fallback;
	}
}

// safely escapes text before inserting it into the page.
function escapeHtml(value) {
	return String(value ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

// escapes text, then turns **bold** and [label](url) into html.
function richText(value) {
	let html = escapeHtml(value);

	html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

	html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
		if (!/^(https?:\/\/|mailto:|\.\/|\/|#)/i.test(url)) {
			return match;
		}

		return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
	});

	return html;
}

function plainText(value) {
	return String(value ?? '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

// makes a path relative to the folder of another file.
function resolveFrom(base, path) {
	return path ? new URL(path, new URL(base, window.location.href)).href : '';
}

function fileTitle(name) {
	return String(name).replace(/\.[^/.]+$/, '');
}

function make(tag, props = {}, children = []) {
	const node = document.createElement(tag);

	for (const [key, value] of Object.entries(props)) {
		if (value === undefined || value === null || value === false) {
			continue;
		}

		if (key === 'class') {
			node.className = value;
		} else if (key === 'text') {
			node.textContent = value;
		} else if (key === 'html') {
			node.innerHTML = value;
		} else {
			node.setAttribute(key, value === true ? '' : value);
		}
	}

	for (const child of [].concat(children)) {
		if (child) {
			node.append(child);
		}
	}

	return node;
}

function cssVar(name) {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// read once and remembered: getComputedStyle forces a style recalculation, and this used to run on every tab switch.
let springCache = null;

function spring() {
	if (!springCache) {
		const easing = cssVar('--md-sys-motion-spatial-medium-easing');

		springCache = {
			easing: easing && CSS.supports('animation-timing-function', easing) ? easing : 'cubic-bezier(0.2, 0, 0, 1)',
			duration: parseFloat(cssVar('--md-sys-motion-spatial-medium-duration')) || 500,
		};
	}

	return springCache;
}

// makes the elements pop in one after another with the theme's spring.
function springIn(nodes, { from = 28, step = 55, max = 12 } = {}) {
	if (reducedMotion.matches) {
		return;
	}

	const { easing, duration } = spring();

	// all the reads first, then all the writes: one layout, never one per card.
	const list = [...nodes];
	const boxes = list.map(node => node.getBoundingClientRect());
	const limit = window.innerHeight * 1.25;
	let shown = 0;

	list.forEach((node, at) => {
		const box = boxes[at];

		if (node.hidden || !box.width || box.top > limit || box.bottom < -120) {
			return;
		}

		const index = shown++;

		node.animate(
			[
				{ opacity: 0, transform: `translateY(${from}px) scale(0.92)` },
				{ opacity: 1, transform: 'none' },
			],
			{ duration: duration + 250, delay: Math.min(index, max) * step, easing, fill: 'backwards' }
		);
	});
}

function loader(size = 'large', label = 'Loading') {
	return make('md-loading-indicator', { variant: 'contained', size, 'aria-label': label });
}

function loadingBlock(text) {
	return make('div', { class: 'loading' }, [loader(72), make('div', { text })]);
}

// shimmering stand-ins that look like the real cards. shown while something is still loading.
function skel(className, children = []) {
	return make('div', { class: `skel ${className}`, 'aria-hidden': 'true' }, [].concat(children));
}

function skeletonCard(kind, index = 0) {
	const tone = TONES[index % TONES.length];

	if (kind === 'work') {
		return make('div', { class: 'skel-card work-skel tone-surface' }, [skel('skel-frame'), skel('skel-line w70')]);
	}

	if (kind === 'contact') {
		return make('div', { class: `skel-card contact-skel tone-${tone}` }, [skel('skel-dot big'), make('div', { class: 'skel-col' }, [skel('skel-line w70'), skel('skel-line w40')])]);
	}

	return make('div', { class: `skel-card tone-${tone}` }, [
		make('div', { class: 'skel-row' }, [skel('skel-dot'), skel('skel-line w50')]),
		skel('skel-line'),
		skel('skel-line w90'),
		skel('skel-line w70'),
	]);
}

function skeletonGrid(kind, count) {
	const layout = { work: 'work-grid', review: 'review-cols', contact: 'contact-grid', page: 'bento' }[kind] || 'bento';

	return make('div', { class: `${layout} skeleton`, 'aria-hidden': 'true' }, Array.from({ length: count }, (_, index) => skeletonCard(kind, index)));
}

function shapeIcon(icon, shape = '6-sided-cookie') {
	return make('div', { class: 'shape-icon', 'aria-hidden': 'true' }, [
		make('md-shape', { name: shape, color: 'var(--tone-accent, var(--md-sys-color-primary))' }),
		make('span', { class: 'material-symbols-rounded icon', text: icon }),
	]);
}

// >> toast

function toast(message) {
	const bar = $('#toast');

	if (bar?.show) {
		bar.show(message, undefined, 2600);
	}
}

// >> theme

function loadPrefs() {
	try {
		return JSON.parse(localStorage.getItem(THEME_STORE)) || {};
	} catch (error) {
		return {};
	}
}

function savePrefs(prefs) {
	try {
		localStorage.setItem(THEME_STORE, JSON.stringify(prefs));
	} catch (error) {
		//// storage can be blocked (private windows). the theme just won't be remembered.
	}
}

// the site's own settings, with sensible defaults for anything missing in site.json.
function configTheme() {
	const configured = site.theme || {};

	return {
		seedColor: configured.seedColor || '#BA1A1A',
		paletteVariant: configured.paletteVariant || 'tonal-spot',
		colorMode: configured.colorMode || 'auto',
		motion: configured.motion || 'expressive',
		contrast: configured.contrast || 'standard',
		themePicker: configured.themePicker !== false,
		shapes: configured.shapes !== false,
	};
}

let prefs = loadPrefs();

function applyTheme() {
	theme = { ...configTheme(), ...prefs };
	springCache = null;

	const dark = theme.colorMode === 'dark' || (theme.colorMode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);

	md3.Theme.applyGlobal({
		scheme: theme.motion,
		motionScheme: theme.motion,
		colorMode: dark ? 'dark' : 'light',
		paletteVariant: theme.paletteVariant,
		primarySeed: theme.seedColor,
		contrast: theme.contrast,
	});

	const surface = cssVar('--md-sys-color-surface');

	if (surface) {
		$('meta[name="theme-color"]')?.setAttribute('content', surface);
	}

	rememberBootColors(dark);
	fxRef?.refresh();
}

let fxRef = null;

// the splash of the NEXT visit starts with these colours (index.html reads them before anything else loads).
function rememberBootColors(dark) {
	const get = name => cssVar(`--md-sys-color-${name}`);
	const colors = {
		surface: get('surface'),
		on: get('on-surface'),
		onv: get('on-surface-variant'),
		primary: get('primary'),
		container: get('primary-container'),
		onc: get('on-primary-container'),
		tertiary: get('tertiary'),
	};

	if (!colors.surface) {
		return;
	}

	let cache = {};

	try {
		cache = JSON.parse(localStorage.getItem('portfolio-boot-v1')) || {};
	} catch (error) {
		cache = {};
	}

	cache[dark ? 'dark' : 'light'] = colors;
	cache.seed = theme.seedColor;
	cache.name = site.name || cache.name;

	try {
		localStorage.setItem('portfolio-boot-v1', JSON.stringify(cache));
	} catch (error) {
		//// storage can be blocked
	}

	for (const [name, value] of Object.entries(colors)) {
		document.documentElement.style.setProperty(`--b-${name}`, value);
	}
}

// Google Sans is built in. any other font from site.json is loaded from google fonts.
function applyFont() {
	const font = String((site.theme || {}).font || '').trim().replace(/['"<>]/g, '');
	const root = document.documentElement.style;

	if (!font || font.toLowerCase() === 'google sans') {
		root.removeProperty('--md-sys-typescale-font-family');
		return;
	}

	const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(font).replace(/%20/g, '+')}:wght@400;500;600;700&display=swap`;

	if (![...document.querySelectorAll('link[rel=stylesheet]')].some(link => link.href === url)) {
		document.head.append(make('link', { rel: 'stylesheet', href: url }));
	}

	root.setProperty('--md-sys-typescale-font-family', `'${font}', 'Google Sans', sans-serif`);
}

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
	if (theme.colorMode === 'auto') {
		applyTheme();
	}
});

// changes the theme with a circle of the new colours growing out of the thing that was clicked.
function changeTheme(patch, origin) {
	prefs = { ...prefs, ...patch };
	savePrefs(prefs);

	if (!document.startViewTransition || reducedMotion.matches) {
		applyTheme();
		syncThemeSheet();
		return;
	}

	const x = origin?.x ?? window.innerWidth / 2;
	const y = origin?.y ?? window.innerHeight / 2;
	const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
	const transition = document.startViewTransition(() => {
		applyTheme();
		syncThemeSheet();
	});

	transition.ready.then(() => {
		document.documentElement.animate(
			{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
			{ duration: 750, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' }
		);
	}).catch(() => {});
}

// >> background shapes
// the big soft shapes behind the page are drawn by the fx worker (Site/fx.worker.js), together with their slow turn and the
// pointer parallax: no elements, nothing to restyle. #backdrop stays as an empty fixed layer.

function buildBackdrop() {
	$('#backdrop').innerHTML = '';
}

// >> confetti

// a burst of little shapes. used for the avatar, the name, the copy buttons and the theme picker.
// they are plain elements with a clip-path (not md-shape web components: those are far too heavy to create in a burst).
const BURST_CLIPS = [[9, 0.09], [5, 0.3], [4, 0.36], [12, 0.16], [6, 0.14], [7, 0.22]].map(([sides, depth]) => {
	const points = [];

	for (let i = 0; i < 40; i++) {
		const angle = (i / 40) * Math.PI * 2;
		const radius = (1 + depth * Math.cos(sides * angle)) / (1 + depth);
		points.push(`${(50 + Math.cos(angle) * radius * 50).toFixed(1)}% ${(50 + Math.sin(angle) * radius * 50).toFixed(1)}%`);
	}

	return `polygon(${points.join(',')})`;
});

function burst(x, y, count = 10) {
	if (reducedMotion.matches) {
		return;
	}

	const colors = ['primary', 'secondary', 'tertiary', 'primary-container', 'tertiary-container'];
	const pieces = document.createDocumentFragment();
	const flights = [];

	for (let i = 0; i < count; i++) {
		const size = 14 + Math.random() * 18;
		const piece = make('i', {
			style: `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;z-index:150;pointer-events:none;background:var(--md-sys-color-${colors[i % colors.length]});clip-path:${BURST_CLIPS[i % BURST_CLIPS.length]};will-change:transform,opacity`,
		});

		pieces.append(piece);

		const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
		const distance = 70 + Math.random() * 110;
		flights.push([piece, angle, distance]);
	}

	document.body.append(pieces);

	for (const [piece, angle, distance] of flights) {
		const animation = piece.animate(
			[
				{ transform: 'translate3d(0, 0, 0) scale(0.2) rotate(0deg)', opacity: 1 },
				{ transform: `translate3d(${Math.cos(angle) * distance * 0.7}px, ${Math.sin(angle) * distance * 0.7}px, 0) scale(1.15) rotate(${Math.random() * 200 - 100}deg)`, opacity: 1, offset: 0.55 },
				{ transform: `translate3d(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 30}px, 0) scale(0.3) rotate(${Math.random() * 360 - 180}deg)`, opacity: 0 },
			],
			{ duration: 750 + Math.random() * 400, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
		);

		animation.onfinish = () => piece.remove();
	}
}

// >> header

let faceIndex = 0;

function renderHeader() {
	const header = $('#header');
	const name = site.name || '';
	header.innerHTML = '';

	if (site.avatar) {
		const face = make('span', { class: 'face' }, [
			make('md-shape', { name: FACE_SHAPES[faceIndex], mask: true }, [make('img', { src: site.avatar, alt: name, draggable: 'false' })]),
		]);

		const halo = make('span', { class: 'halo', 'aria-hidden': 'true' }, [
			make('md-shape', { name: FACE_SHAPES[(faceIndex + 4) % FACE_SHAPES.length], color: 'var(--md-sys-color-tertiary-container)' }),
		]);

		const avatar = make('button', { class: 'avatar', type: 'button', 'aria-label': `${name}: change the shape` }, [halo, face]);

		avatar.addEventListener('click', () => {
			faceIndex = (faceIndex + 1) % FACE_SHAPES.length;

			const faceShape = face.firstElementChild;
			const haloShape = halo.firstElementChild;
			const box = avatar.getBoundingClientRect();

			if (reducedMotion.matches) {
				faceShape.setAttribute('name', FACE_SHAPES[faceIndex]);
				haloShape.setAttribute('name', FACE_SHAPES[(faceIndex + 4) % FACE_SHAPES.length]);
				burst(box.left + box.width / 2, box.top + box.height / 2);
				return;
			}

			const { easing, duration } = spring();

			// the old shape melts away on top while the new one springs in underneath. only the inner layers are animated, so nothing fights the hover tilt of the button (that was the snap).
			const ghost = face.cloneNode(true);
			ghost.classList.add('ghost');
			ghost.setAttribute('aria-hidden', 'true');
			avatar.append(ghost);
			ghost.animate(
				[{ opacity: 1, transform: 'scale(1) rotate(0deg)' }, { opacity: 0, transform: 'scale(1.16) rotate(10deg)' }],
				{ duration: 360, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'forwards' }
			).onfinish = () => ghost.remove();

			faceShape.setAttribute('name', FACE_SHAPES[faceIndex]);
			haloShape.setAttribute('name', FACE_SHAPES[(faceIndex + 4) % FACE_SHAPES.length]);

			face.animate(
				[{ opacity: 0.2, transform: 'scale(0.78) rotate(-12deg)' }, { opacity: 1, transform: 'scale(1.05) rotate(3deg)', offset: 0.55 }, { opacity: 1, transform: 'scale(1) rotate(0deg)' }],
				{ duration: duration + 260, easing }
			);
			halo.animate(
				[{ transform: 'scale(0.9) rotate(-18deg)' }, { transform: 'scale(1.1) rotate(8deg)', offset: 0.5 }, { transform: 'scale(1) rotate(0deg)' }],
				{ duration: duration + 320, easing }
			);

			burst(box.left + box.width / 2, box.top + box.height / 2);
		});

		header.append(avatar);
	}

	const title = make('h1', { class: 'name', 'aria-label': name });

	[...name].forEach(character => {
		title.append(make('span', { class: 'ch', 'aria-hidden': 'true', text: character }));
	});

	// click a letter: it squishes, the wave runs through the neighbours, and little shapes pop out.
	title.addEventListener('click', event => {
		const letter = event.target.closest('.ch');

		if (!letter) {
			return;
		}

		const letters = [...title.children];
		const origin = letters.indexOf(letter);

		burst(event.clientX, event.clientY, 9);

		if (reducedMotion.matches) {
			return;
		}

		const { easing, duration } = spring();

		letters.forEach((node, index) => {
			const distance = Math.abs(index - origin);
			const tilt = index % 2 ? 7 : -7;

			node.animate(
				[
					{ transform: 'none' },
					{ transform: `translateY(-${Math.max(26 - distance * 5, 6)}%) scale(${1.28 - distance * 0.04}, 0.8) rotate(${tilt}deg)`, color: 'var(--md-sys-color-primary)', offset: 0.35 },
					{ transform: 'translateY(4%) scale(0.94, 1.1)', offset: 0.65 },
					{ transform: 'none' },
				],
				{ duration: duration + 260, delay: distance * 45, easing }
			);
		});
	});

	header.append(title);

	if (site.role) {
		header.append(make('md-chip', { class: 'role', variant: 'assist', icon: 'auto_awesome', label: site.role }));
	}

	if (!reducedMotion.matches) {
		const { easing, duration } = spring();

		[...title.children].forEach((letter, index) => {
			letter.animate(
				[
					{ opacity: 0, transform: 'translateY(70%) rotate(-12deg) scale(0.4)' },
					{ opacity: 1, transform: 'none' },
				],
				{ duration: duration + 300, delay: 160 + index * 55, easing, fill: 'backwards' }
			);
		});

		springIn([header.querySelector('.avatar'), header.querySelector('.role')].filter(Boolean), { from: 10, step: 260 });
	}

	document.title = seo.pageTitle || (name ? `${name}'s Portfolio` : 'Portfolio');
}

// >> tabs

// the first tab is always the landing tab and has no hash.
function hashFor(tab, index) {
	if (index === 0) {
		return '';
	}

	return String(tab.hash ?? tab.id).replace(/^#/, '').toLowerCase();
}

function tabIcon(tab) {
	return tab.icon || TYPE_ICONS[tab.type] || 'star';
}

function buildNav() {
	const pill = $('#nav-pill');
	const bar = $('#nav-bar');
	pill.innerHTML = '';
	bar.innerHTML = '';

	if (tabList.length < 2) {
		$('#nav').hidden = true;
		return;
	}

	// no `selection="single"`: the group's own selection logic fights with the liquid indicator (and re-renders every button on each switch).
	const group = make('md-button-group', { variant: 'connected', role: 'group', 'aria-label': 'Sections' });

	tabList.forEach(tab => {
		const button = make('md-button', { label: tab.label || tab.id, icon: tabIcon(tab), 'data-tab': tab.id });

		button.addEventListener('click', () => {
			if (tab.id !== activeId) {
				switchTab(tab.id);
			}
		});

		group.append(button);
	});

	// the liquid: a jelly blob that stretches across to the selected tab.
	const liquid = make('div', { class: 'liquid', 'aria-hidden': 'true' }, [make('i', { class: 'drop' })]);

	pill.append(liquid, group);
	liquidState.pill = pill;
	liquidState.group = group;
	liquidState.drop = liquid.firstElementChild;
	liquidState.index = null;
	new ResizeObserver(() => settleLiquid()).observe(group);

	const items = tabList.map(tab => ({ icon: tabIcon(tab), label: tab.label || tab.id }));
	const navigation = make('md-navigation-bar', { items: JSON.stringify(items), selected: '0', 'aria-label': 'Sections' });

	navigation.addEventListener('change', event => {
		const tab = tabList[event.detail.index];

		if (tab && tab.id !== activeId) {
			switchTab(tab.id);
		}
	});

	bar.append(navigation);

	// the pill grows a shadow once it floats over the content.
	const sentinel = $('#nav-sentinel');

	new IntersectionObserver(([entry]) => {
		$('#nav').classList.toggle('stuck', !entry.isIntersecting);
	}, { rootMargin: '-16px 0px 0px 0px' }).observe(sentinel);
}

// >> tab indicator
// one pill under the selected tab. it just slides: left / width are CSS transitions with the theme's spring, so the browser does
// the animation, a click in the middle of a slide simply retargets it, and there is nothing to simulate in JavaScript.

const liquidState = { pill: null, group: null, drop: null, index: null };

function liquidRect(index) {
	const { pill, group } = liquidState;
	const button = group?.children[index];

	if (!button) {
		return null;
	}

	const base = pill.getBoundingClientRect();
	const box = button.getBoundingClientRect();

	if (!box.width) {
		return null;
	}

	return { l: box.left - base.left + pill.scrollLeft, w: box.width, y: box.top - base.top, h: box.height };
}

function placeLiquid(index, animate) {
	const { drop } = liquidState;
	const rect = liquidRect(index);

	if (!drop || !rect) {
		return;
	}

	if (!animate) {
		drop.style.transition = 'none';
	}

	drop.style.left = `${rect.l}px`;
	drop.style.width = `${rect.w}px`;
	drop.style.top = `${rect.y}px`;
	drop.style.height = `${rect.h}px`;

	if (!animate) {
		void drop.offsetWidth;
		drop.style.transition = '';
	}
}

// puts the pill exactly under the tab, no motion (first draw, resize, fonts changing).
function settleLiquid() {
	if (liquidState.index !== null) {
		placeLiquid(liquidState.index, false);
	}
}

function moveLiquid(from, to) {
	liquidState.index = to;
	placeLiquid(to, from !== null && !reducedMotion.matches);
}

function buildPanels() {
	const panels = $('#panels');
	panels.innerHTML = '';

	tabList.forEach(tab => {
		panels.append(make('section', { class: 'panel', id: `tab-${tab.id}`, 'aria-label': tab.label || tab.id }));
	});
}

function syncNav(index) {
	const group = $('#nav-pill md-button-group');
	const navigation = $('#nav-bar md-navigation-bar');

	// md-button's own `selected` re-renders its shape (10-15 ms EACH), so the lit-up look is a class + a colour variable instead.
	group?.querySelectorAll('md-button').forEach((button, i) => {
		const on = i === index;

		if (button.classList.contains('on') !== on) {
			button.classList.toggle('on', on);
		}

		button.setAttribute('aria-current', on ? 'page' : 'false');
	});

	if (navigation && navigation.getAttribute('selected') !== String(index)) {
		navigation.setAttribute('selected', String(index));
	}

	if (liquidState.drop && liquidState.index !== index) {
		moveLiquid(liquidState.index, index);
	}
}

// switches the currently visible portfolio tab.
function switchTab(tabId, updateHash = true) {
	const index = tabList.findIndex(tab => tab.id === tabId);

	if (index === -1) {
		return;
	}

	const first = activeId === null;
	activeId = tabId;

	// 1. everything that READS the layout happens first, while it is still clean (reading it after the panels change would make
	//    the browser lay out the whole new page right here, inside the click).
	const navTop = first ? 0 : $('#nav').getBoundingClientRect().top + window.scrollY - 14;
	syncNav(index);

	// 2. then the writes
	if (!first && window.scrollY > navTop) {
		window.scrollTo({ top: navTop, behavior: 'auto' });
	}

	document.querySelectorAll('.panel').forEach(panel => {
		panel.classList.toggle('active', panel.id === `tab-${tabId}`);
	});

	const panel = $(`#tab-${tabId}`);
	const fresh = loadTab(tabList[index], panel);

	wantMedia(tabList[index].type);

	if (updateHash) {
		const hash = hashFor(tabList[index], index);
		const newHash = hash ? `#${hash}` : '';

		if (window.location.hash !== newHash) {
			history.pushState(null, '', `${window.location.pathname}${window.location.search}${newHash}`);
		}
	}
}

function openHashTab() {
	const hash = window.location.hash.replace(/^#/, '').toLowerCase();
	const index = hash ? tabList.findIndex((tab, i) => hashFor(tab, i) === hash) : 0;

	switchTab(tabList[Math.max(index, 0)].id, false);
}

// fills a tab the first time it is opened. returns true if it was filled just now.
function loadTab(tab, panel) {
	if (loadedTabs.has(tab.id)) {
		return false;
	}

	loadedTabs.add(tab.id);

	const body = make('div', { class: 'panel-body' });

	if (tab.title) {
		panel.append(make('div', { class: 'panel-head', 'data-pop': true }, [make('h2', { class: 'panel-title', text: tab.title })]));
	}

	panel.append(body);

	const loaders = { page: loadPage, work: loadWork, reviews: loadReviews, contact: loadContact };

	tabPromises.set(tab.id, Promise.resolve((loaders[tab.type] || loadPage)(tab, body, panel)).catch(error => console.error(error)));

	return true;
}

function revealPanel(panel) {
	// while the boot splash is up the first reveal is done by init().
	if (document.documentElement.classList.contains('booting')) {
		return;
	}

	springIn(panel.querySelectorAll('[data-pop]'), { from: 30, step: 60, max: 12 });
}

// >> pages

function autoIcon(heading, index) {
	const match = HEADING_ICONS.find(([pattern]) => pattern.test(heading || ''));

	return match ? match[1] : FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

function sectionContent(section) {
	const parts = [];

	[].concat(section.text || []).forEach(paragraph => {
		parts.push(make('p', { class: 'card-text', html: richText(paragraph) }));
	});

	if (section.items && section.items.length) {
		parts.push(make('ul', { class: 'bullets' }, section.items.map(item => make('li', { html: richText(item) }))));
	}

	return parts;
}

// renders a text page from Config/pages/<id>.json.
async function loadPage(tab, body, panel) {
	let page = data.pages.get(tab.id);

	if (page === undefined) {
		body.append(skeletonGrid('page', 4));
		page = await fetchJson(`${CONFIG_DIR}/pages/${tab.id}.json`, null);
		data.pages.set(tab.id, page);
		body.innerHTML = '';
	}

	if (!page || !(page.sections || []).length) {
		body.append(make('div', { class: 'empty', text: 'Nothing here yet.' }));
		return;
	}

	const sections = page.sections;

	if (page.layout === 'accordion') {
		const accordion = make('div', { class: 'accordion' });

		sections.forEach((section, index) => {
			const content = make('div', { class: 'panel-content' }, sectionContent(section));

			if (section.badge) {
				content.append(make('md-chip', { class: 'card-badge', variant: 'assist', icon: section.icon || autoIcon(section.heading, index), label: plainText(section.badge) }));
			}

			const item = make('md-expansion-panel', { headline: section.heading || '', 'data-pop': true, open: index === 0 }, [
				make('span', { slot: 'leading-icon', class: 'material-symbols-rounded panel-icon', text: section.icon || autoIcon(section.heading, index) }),
				content,
			]);

			accordion.append(item);
		});

		body.append(accordion);
		revealPanel(panel);
		return;
	}

	const bento = make('div', { class: 'bento' });

	sections.forEach((section, index) => {
		const icon = section.icon || autoIcon(section.heading, index);
		const inner = make('div', { class: 'card-body' }, [
			make('div', { class: 'card-head' }, [
				shapeIcon(icon, FACE_SHAPES[(index * 5) % FACE_SHAPES.length]),
				section.heading ? make('h3', { class: 'card-title', text: section.heading }) : null,
			]),
			...sectionContent(section),
			section.badge ? make('md-chip', { class: 'card-badge', variant: 'assist', icon, label: plainText(section.badge) }) : null,
		]);

		bento.append(make('md-card', { class: `tone tone-${TONES[index % TONES.length]}`, variant: 'filled', 'data-pop': true }, [inner]));
	});

	body.append(bento);
	revealPanel(panel);
}

// >> work

// the github api is only used if Work/index.json is missing and a github repo is set in site.json.
function githubApi(folder) {
	const github = site.github || {};

	if (!github.owner || !github.repo) {
		return null;
	}

	const branch = github.branch || 'main';

	return {
		list: `https://api.github.com/repos/${github.owner}/${github.repo}/contents/${folder}?ref=${branch}`,
		raw: `https://raw.githubusercontent.com/${github.owner}/${github.repo}/${branch}`,
	};
}

// gets all files inside the Work folder.
async function getWorkFiles() {
	const manifest = await fetchJson('Work/index.json', null);

	if (Array.isArray(manifest)) {
		return manifest.map(file => {
			const name = typeof file === 'string' ? file : file.name;

			return {
				name,
				title: typeof file === 'string' ? '' : file.title,
				url: (typeof file !== 'string' && file.url) || `Work/${encodeURIComponent(name)}`,
			};
		});
	}

	const github = githubApi('Work');

	if (!github) {
		throw new Error('Work/index.json is missing. Open the editor and press Save & Build.');
	}

	const response = await fetch(github.list);

	if (!response.ok) {
		throw new Error('Unable to load the Work folder.');
	}

	return (await response.json())
		.filter(file => file.type === 'file')
		.map(file => ({ name: file.name, title: '', url: file.download_url }));
}

function formatDuration(seconds) {
	const total = Math.round(seconds);
	const minutes = Math.floor(total / 60);

	return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

// >> background loading
// every picture and video is loaded in the background, a few at a time ("lanes"), so they are ready before they are opened.

const LANES = 4;
const mediaQueue = [];
let activeLanes = 0;

function lowData() {
	const connection = navigator.connection;

	return Boolean(connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || '')));
}

// the media worker (Site/media.worker.js) shrinks pictures and video frames off the main thread. one call = one message.
let mediaWorker = null;
let mediaCalls = 0;
const mediaWaiting = new Map();

function mediaCall(message, transfer = []) {
	return new Promise((resolve, reject) => {
		try {
			if (!mediaWorker) {
				mediaWorker = new Worker(new URL('./media.worker.js', import.meta.url));
				mediaWorker.onmessage = event => {
					const call = mediaWaiting.get(event.data.id);
					mediaWaiting.delete(event.data.id);

					if (call) {
						event.data.blob ? call.resolve(event.data.blob) : call.reject(new Error(event.data.error));
					}
				};
			}

			const id = ++mediaCalls;
			mediaWaiting.set(id, { resolve, reject });
			// (a worker resolves a relative address against ITS OWN folder, so the page's absolute address is sent)
			mediaWorker.postMessage({ ...message, id, url: message.url && new URL(message.url, document.baseURI).href }, transfer);
		} catch (error) {
			reject(error);
		}
	});
}

function queueMedia(job, priority = 0) {
	mediaQueue.push({ job, priority });
	mediaQueue.sort((a, b) => b.priority - a.priority);
	pumpMedia();
}

function pumpMedia() {
	while (activeLanes < LANES && mediaQueue.length) {
		const { job } = mediaQueue.shift();
		activeLanes++;

		Promise.resolve().then(job).catch(() => {}).finally(() => {
			activeLanes--;
			pumpMedia();
		});
	}
}

// a tab's media only starts downloading when that tab is opened for the first time.
const lazyMedia = new Map();

function lazyFor(type) {
	if (!lazyMedia.has(type)) {
		lazyMedia.set(type, { jobs: null, wanted: false, started: false });
	}

	return lazyMedia.get(type);
}

function pumpLazy(state) {
	if (state.wanted && state.jobs && !state.started) {
		state.started = true;
		state.jobs.forEach(job => queueMedia(job, 1));
	}
}

function setLazyJobs(type, jobs) {
	const state = lazyFor(type);
	state.jobs = jobs;
	pumpLazy(state);
}

function wantMedia(type) {
	const state = lazyFor(type);
	state.wanted = true;
	pumpLazy(state);
}

// a video that is not playing keeps NOTHING in memory: no decoder, no buffered data (a poster picture stands in for it)
function releaseVideo(video) {
	if (video.getAttribute('src')) {
		video.pause();
		video.removeAttribute('src');
		video.load();
	}
}

// >> work

const WORK_SORTS = [['default', 'Default', 'sort'], ['az', 'A–Z', 'sort_by_alpha'], ['za', 'Z–A', 'swap_vert'], ['type', 'Type', 'movie']];
const WORK_LAYOUTS = [['large', 'Large', 'grid_view'], ['compact', 'Compact', 'apps'], ['list', 'List', 'view_list']];
const WORK_FILTERS = [['all', 'All'], ['video', 'Videos'], ['image', 'Images']];

const workState = { visible: [] };

// the visitor's last choice is remembered.
const workView = (() => {
	let saved = {};

	try {
		saved = JSON.parse(localStorage.getItem(WORK_STORE)) || {};
	} catch (error) {
		saved = {};
	}

	return {
		filter: WORK_FILTERS.some(([value]) => value === saved.filter) ? saved.filter : 'all',
		sort: WORK_SORTS.some(([value]) => value === saved.sort) ? saved.sort : 'default',
		layout: WORK_LAYOUTS.some(([value]) => value === saved.layout) ? saved.layout : 'large',
	};
})();

function saveWorkView() {
	try {
		localStorage.setItem(WORK_STORE, JSON.stringify(workView));
	} catch (error) {
		//// storage can be blocked. the choice just isn't remembered.
	}
}

// a shimmering cover that sits on a video / picture until it is ready, with the loader on top.
function bufferOverlay(frame) {
	const cover = make('div', { class: 'skel skel-fill', 'aria-hidden': 'true' });
	// a plain css ring (36 animated web components made everything lag while the media loaded)
	const spinner = make('div', { class: 'buffer', 'aria-hidden': 'true' }, [make('i', { class: 'spin' })]);
	frame.append(cover, spinner);

	return {
		show() {
			if (!spinner.isConnected) {
				frame.append(spinner);
			}

			spinner.classList.remove('done');
		},
		hide() {
			cover.classList.add('gone');
			spinner.classList.add('done');

			// nothing animates behind a finished card
			setTimeout(() => {
				if (spinner.classList.contains('done')) {
					spinner.remove();
				}
			}, 500);
			setTimeout(() => cover.classList.contains('gone') && cover.remove(), 700);
		},
	};
}

// creates a work item from an image or a video. the media itself is loaded later, by the background lanes.
function createWorkItem(file, index) {
	const lowerName = file.name.toLowerCase();
	const kind = VIDEO_EXTENSIONS.some(type => lowerName.endsWith(type)) ? 'video' : IMAGE_EXTENSIONS.some(type => lowerName.endsWith(type)) ? 'image' : null;

	if (!kind) {
		return null;
	}

	const title = file.title || fileTitle(file.name);
	const frame = make('div', { class: 'work-frame' });
	const buffer = bufferOverlay(frame);
	const meta = make('div', { class: 'work-meta' }, [make('h3', { class: 'work-name', text: title, title })]);
	const item = { file, index, kind, title, url: file.url, duration: 0, ready: false };
	const done = () => {
		item.ready = true;
		buffer.hide();
	};

	if (kind === 'video') {
		const video = make('video', { muted: true, loop: true, playsinline: true, preload: 'none', 'aria-hidden': 'true', tabindex: '-1' });
		video.muted = true;
		video.addEventListener('loadedmetadata', () => {
			if (!item.duration) {
				item.duration = video.duration;
				meta.append(make('md-chip', { variant: 'assist', icon: 'play_arrow', label: formatDuration(video.duration) }));
			}
		});
		video.addEventListener('playing', () => buffer.hide());
		video.addEventListener('waiting', () => buffer.show());
		video.addEventListener('error', () => {
			if (video.getAttribute('src')) {
				done();
				frame.append(make('div', { class: 'buffer', html: '<span class="material-symbols-rounded" style="font-size:40px;color:var(--md-sys-color-error)">error</span>' }));
			}
		});

		frame.prepend(video);
		item.video = video;

		// the card's picture: only the start of the file is read, one frame is taken, shrunk by the worker into a small poster, and the
		// video is released again. so 19 videos cost 19 small pictures, not 19 decoders and their buffers.
		item.load = () => new Promise(resolve => {
			const finish = () => {
				clearTimeout(timer);
				releaseVideo(video);
				done();
				resolve();
			};
			const timer = setTimeout(finish, 25000);

			video.addEventListener('loadeddata', async () => {
				try {
					const bitmap = await createImageBitmap(video);
					video.poster = URL.createObjectURL(await mediaCall({ type: 'frame', bitmap, width: 800 }, [bitmap]));
				} catch (error) {
					//// no poster: the card just stays dark until it is hovered
				}

				finish();
			}, { once: true });
			video.addEventListener('error', finish, { once: true });
			video.preload = 'metadata';
			video.src = `${file.url}#t=0.001`;
		});
	} else {
		const image = make('img', { alt: title, decoding: 'async', draggable: 'false' });
		image.addEventListener('load', done);
		image.addEventListener('error', done);
		frame.prepend(image);
		meta.append(make('md-chip', { variant: 'assist', icon: 'image', label: 'Image' }));

		// the card shows a small copy (made by the worker): the full picture is only fetched when it is opened in the viewer.
		item.load = async () => {
			let source = file.url;

			try {
				source = URL.createObjectURL(await mediaCall({ type: 'thumb', url: file.url, width: 800 }));
			} catch (error) {
				//// the worker could not make it: the picture loads the normal way
			}

			await new Promise(resolve => {
				image.addEventListener('load', resolve, { once: true });
				image.addEventListener('error', resolve, { once: true });
				image.src = source;
			});
		};
	}

	frame.append(make('span', { class: 'kind', 'aria-hidden': 'true' }, [make('span', { class: 'material-symbols-rounded', text: kind === 'video' ? 'videocam' : 'image' })]));

	const open = make('button', { class: 'work-open', type: 'button', 'aria-label': `Open ${title}` }, [
		make('span', { class: 'material-symbols-rounded', 'aria-hidden': 'true', text: kind === 'video' ? 'play_arrow' : 'zoom_in' }),
	]);

	frame.append(open);

	// a plain element, not md-card: 36 web components made sorting and switching views slow.
	const card = make('article', { class: 'tone work-card tone-surface', 'data-pop': true }, [
		make('div', { class: 'card-body' }, [frame, meta]),
	]);

	const show = event => {
		event.stopPropagation();
		openWorkViewer(item);
	};

	open.addEventListener('click', show);
	card.addEventListener('click', show);
	card.style.cursor = 'pointer';

	// a muted preview streams while the pointer is over a video card, and is let go of a moment after it leaves.
	if (kind === 'video') {
		let letGo = 0;

		card.addEventListener('pointerenter', () => {
			clearTimeout(letGo);

			if (!item.ready) {
				return;
			}

			if (!item.video.getAttribute('src')) {
				item.video.preload = 'auto';
				item.video.src = file.url;
			}

			item.video.play().catch(() => {});
		});

		card.addEventListener('pointerleave', () => {
			item.video.pause();
			clearTimeout(letGo);
			letGo = setTimeout(() => releaseVideo(item.video), 2500);
		});

		item.letGo = () => {
			clearTimeout(letGo);
			releaseVideo(item.video);
		};
	}

	item.card = card;

	return item;
}

function openWorkViewer(item) {
	const list = workState.visible.length ? workState.visible : [item];

	openViewer(
		list.map(entry => ({ type: entry.kind, src: entry.url, title: entry.title, sub: entry.kind === 'video' ? 'Video' : 'Image' })),
		Math.max(list.indexOf(item), 0)
	);

	// whatever was previewing on a card is let go of: the opened video gets the whole connection.
	list.forEach(entry => entry.letGo?.());
}

// sorts and filters the cards. the cards are never moved in the page (moving a video resets it): the grid's `order` does the sorting.
function applyWorkView(grid, items, animate) {
	const byTitle = (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });

	const sorted = [...items].sort((a, b) => {
		if (workView.sort === 'az') {
			return byTitle(a, b);
		}

		if (workView.sort === 'za') {
			return byTitle(b, a);
		}

		if (workView.sort === 'type') {
			return (a.kind === b.kind ? 0 : a.kind === 'video' ? -1 : 1) || a.index - b.index;
		}

		return a.index - b.index;
	});

	const visible = sorted.filter(item => workView.filter === 'all' || item.kind === workView.filter);
	const shown = new Set(visible);

	grid.className = `work-grid layout-${workView.layout}`;

	sorted.forEach((item, rank) => {
		item.card.style.order = String(rank);
		item.card.hidden = !shown.has(item);
	});

	workState.visible = visible;

	if (animate && !reducedMotion.matches) {
		popVisible(visible);
	}
}

// only the cards that are on screen animate, and only a handful: that is what keeps sorting smooth.
function popVisible(list) {
	let count = 0;

	for (const item of list) {
		const box = item.card.getBoundingClientRect();

		if (box.bottom < -40 || box.top > window.innerHeight * 1.1) {
			continue;
		}

		item.card.animate(
			[{ opacity: 0, transform: 'translateY(16px) scale(0.96)' }, { opacity: 1, transform: 'none' }],
			{ duration: 340, delay: Math.min(count, 9) * 26, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' }
		);

		if (++count >= 14) {
			break;
		}
	}
}

// a segmented control of plain buttons: nothing to wait for, so its icons are there from the very first frame.
function segmented(label, options, value, onChange) {
	const group = make('div', { class: 'seg', role: 'radiogroup', 'aria-label': label });

	options.forEach(([id, text, icon]) => {
		const button = make('button', { class: 'seg-btn', type: 'button', role: 'radio', 'data-value': id }, [
			make('span', { class: 'material-symbols-rounded', 'aria-hidden': 'true', text: icon }),
			make('span', { class: 'seg-text', text }),
		]);

		button.addEventListener('click', () => {
			if (current !== id) {
				onChange(id);
			}
		});

		group.append(button);
	});

	let current = value;

	const set = id => {
		current = id;

		group.querySelectorAll('.seg-btn').forEach(button => {
			const on = button.dataset.value === id;
			button.classList.toggle('on', on);
			button.setAttribute('aria-checked', String(on));
		});
	};

	set(value);

	return { el: group, set };
}

// loads all proof of work media.
async function loadWork(tab, body, panel) {
	let work = data.work;

	if (!work) {
		body.append(skeletonGrid('work', 6));

		try {
			work = { files: await getWorkFiles() };
		} catch (error) {
			work = { error };
		}

		data.work = work;
		body.innerHTML = '';
	}

	if (work.error) {
		console.error(work.error);
		loadedTabs.delete(tab.id);
		data.work = null;
		body.append(make('div', { class: 'empty', text: work.error.message || 'Unable to load proof of work.' }));
		return;
	}

	const items = work.files.map((file, index) => createWorkItem(file, index)).filter(Boolean);

	if (!items.length) {
		body.append(make('div', { class: 'empty', text: 'No proof of work has been added yet.' }));
		return;
	}

	const head = panel.querySelector('.panel-head');
	const countChip = make('md-chip', { variant: 'assist', icon: 'play_circle', label: '' });
	head?.append(countChip);

	const grid = make('div', { class: 'work-grid' });
	const empty = make('div', { class: 'empty', text: 'Nothing matches that filter.', hidden: true });
	const countOf = kind => items.filter(item => kind === 'all' || item.kind === kind).length;

	// toolbar: filter by type, sort, and how the projects are laid out.
	const filterOptions = WORK_FILTERS.filter(([value]) => value === 'all' || countOf(value)).map(([value, label]) => [value, `${label} · ${countOf(value)}`, value === 'video' ? 'videocam' : value === 'image' ? 'image' : 'apps']);
	const filterControl = segmented('Filter by type', filterOptions, workView.filter, value => {
		workView.filter = value;
		saveWorkView();
		refresh(true);
	});

	const sortControl = segmented('Sort projects', WORK_SORTS, workView.sort, value => {
		workView.sort = value;
		saveWorkView();
		refresh(true);
	});

	const layoutControl = segmented('Layout', WORK_LAYOUTS, workView.layout, value => {
		workView.layout = value;
		saveWorkView();
		refresh(true);
	});

	const bar = make('div', { class: 'work-bar', 'data-pop': true }, [
		make('div', { class: 'work-bar-group' }, [make('span', { class: 'field-label', text: 'Show' }), filterControl.el]),
		make('div', { class: 'work-bar-group' }, [make('span', { class: 'field-label', text: 'Sort' }), sortControl.el]),
		make('div', { class: 'work-bar-group' }, [make('span', { class: 'field-label', text: 'View' }), layoutControl.el]),
	]);

	const refresh = animate => {
		applyWorkView(grid, items, animate);

		filterControl.set(workView.filter);
		sortControl.set(workView.sort);
		layoutControl.set(workView.layout);

		const shown = workState.visible.length;
		countChip.setAttribute('label', shown === items.length ? `${items.length} ${items.length === 1 ? 'project' : 'projects'}` : `${shown} of ${items.length} projects`);
		empty.hidden = shown > 0;
	};

	// the cards go into the grid once and never move again; sorting only changes their `order`.
	items.forEach(item => grid.append(item.card));
	body.append(bar, grid, empty);
	refresh(false);

	// nothing is downloaded until the tab is opened (wantMedia is called from switchTab).
	setLazyJobs('work', items.map(item => item.load));

	revealPanel(panel);
}

// >> reviews

// gets the list of review folders.
async function getReviewFiles() {
	const manifest = await fetchJson('Reviews/index.json', null);

	if (Array.isArray(manifest)) {
		return manifest.map(entry => {
			const name = typeof entry === 'string' ? entry : entry.name;

			return { name, url: `Reviews/${encodeURIComponent(name)}/index.json` };
		});
	}

	const github = githubApi('Reviews');

	if (!github) {
		throw new Error('Reviews/index.json is missing. Open the editor and press Save & Build.');
	}

	const response = await fetch(github.list);

	if (!response.ok) {
		throw new Error('Unable to load the Reviews folder.');
	}

	return (await response.json())
		.filter(entry => entry.type === 'dir')
		.map(client => ({ name: client.name, url: `${github.raw}/Reviews/${encodeURIComponent(client.name)}/index.json` }));
}

// >> viewer
// one big viewer for everything: pictures and videos, with a title, arrows, dots and a counter.

const viewer = { entries: [], index: 0, dialog: null, parts: null, startX: null };

function openViewer(entries, index = 0) {
	if (!entries.length || !viewer.dialog) {
		return;
	}

	viewer.entries = entries;
	viewer.index = Math.min(Math.max(index, 0), entries.length - 1);

	const { dots } = viewer.parts;

	dots.replaceChildren(...entries.map((entry, i) => {
		const dot = make('button', { class: 'vdot', type: 'button', role: 'tab', 'aria-label': `${i + 1}: ${entry.title}`, title: entry.title });
		dot.addEventListener('click', () => goViewer(i));
		return dot;
	}));

	renderViewer(0);

	if (!viewer.dialog.open) {
		viewer.dialog.showModal();
	}
}

function goViewer(index) {
	if (index === viewer.index) {
		return;
	}

	const direction = index > viewer.index ? 1 : -1;
	viewer.index = index;
	renderViewer(direction);
}

function stepViewer(direction) {
	const count = viewer.entries.length;

	if (count < 2) {
		return;
	}

	viewer.index = (viewer.index + direction + count) % count;
	renderViewer(direction);
}

function viewerSlide(entry) {
	const slide = make('div', { class: 'viewer-slide' });
	const cover = make('div', { class: 'skel skel-fill', 'aria-hidden': 'true' });
	const spinner = make('div', { class: 'buffer' }, [loader(64)]);
	const ready = () => {
		cover.classList.add('gone');
		spinner.classList.add('done');
	};
	let media;

	if (entry.type === 'video') {
		// no native controls (and no native buffering circle) until the video can play: our own loader is the only thing on top.
		media = make('video', { playsinline: true, autoplay: true, preload: 'auto', 'aria-label': entry.title });
		media.addEventListener('loadeddata', () => {
			media.controls = true;
			ready();
		});
		media.addEventListener('waiting', () => {
			cover.classList.remove('gone');
			spinner.classList.remove('done');
		});
		media.addEventListener('playing', ready);
		media.addEventListener('error', ready);
		media.src = entry.src;
	} else {
		media = make('img', { alt: entry.title, draggable: 'false', decoding: 'async' });
		media.addEventListener('load', ready);
		media.addEventListener('error', ready);
		media.src = entry.src;

		if (media.complete) {
			ready();
		}
	}

	slide.append(media, cover, spinner);

	return slide;
}

function renderViewer(direction) {
	const { media, title, sub, count, prev, next, dots } = viewer.parts;
	const entry = viewer.entries[viewer.index];
	const many = viewer.entries.length > 1;

	title.textContent = entry.title;
	sub.textContent = entry.sub || '';
	count.textContent = `${viewer.index + 1} / ${viewer.entries.length}`;
	prev.hidden = next.hidden = dots.hidden = !many;

	[...dots.children].forEach((dot, i) => {
		const distance = Math.abs(i - viewer.index);
		dot.classList.toggle('on', distance === 0);
		dot.setAttribute('aria-selected', String(distance === 0));
		dot.hidden = distance > 6;
		dot.style.setProperty('--d', String(Math.min(distance, 6)));
	});

	const slide = viewerSlide(entry);
	media.replaceChildren(slide);

	if (!reducedMotion.matches) {
		const { easing, duration } = spring();

		slide.animate(
			[{ opacity: 0, transform: direction ? `translateX(${direction * 56}px) scale(0.95)` : 'scale(0.92)' }, { opacity: 1, transform: 'none' }],
			{ duration: duration, easing }
		);
	}

	// the neighbours are warmed up so the arrows feel instant.
	[viewer.index - 1, viewer.index + 1].forEach(i => {
		const neighbour = viewer.entries[(i + viewer.entries.length) % viewer.entries.length];

		if (neighbour && neighbour.type === 'image') {
			new Image().src = neighbour.src;
		}
	});
}

// reads every review (and warms up the picture of each person).
async function fetchReviews(onEach) {
	const files = await getReviewFiles();

	const reviews = await Promise.all(
		files.map(async file => {
			const review = await fetchJson(file.url, null);

			if (!review) {
				return null;
			}

			// pfp and proof are relative to the review's own folder.
			review.pfp = resolveFrom(file.url, review.pfp);
			review.proof = resolveFrom(file.url, review.proof);

			if (onEach) {
				await onEach(review);
			}

			return review;
		})
	);

	return reviews.filter(Boolean);
}

// creates a review card from json data.
function createReview(review, index, proofs) {
	const name = review.name || 'Anonymous';
	const tone = TONES[(index + 1) % TONES.length];

	const picture = make('div', { class: 'review-pfp' });
	const initial = make('div', { class: 'fallback', text: name.slice(0, 1).toUpperCase() });
	const shape = make('md-shape', { name: FACE_SHAPES[(index * 3) % FACE_SHAPES.length], mask: true }, [initial]);

	if (review.pfp) {
		// not lazy: this image is not in the page until it has loaded, so a lazy one would never start.
		const image = make('img', { src: review.pfp, alt: name, draggable: 'false' });
		image.addEventListener('load', () => initial.replaceWith(image));
	}

	picture.append(shape);

	const inner = make('div', { class: 'card-body' }, [
		make('div', { class: 'review-top' }, [picture, make('h3', { class: 'review-name', text: name })]),
		make('p', { class: 'review-text', text: review.text || '' }),
	]);

	if (review.proof) {
		const loaderBox = make('div', { class: 'loading', style: 'padding:18px 0 0' }, [loader(48)]);
		const image = make('img', { alt: `Proof from ${name}` });

		// the image sits in a real button: md-card swallows clicks on plain elements.
		const zoom = make('button', { class: 'proof-zoom', type: 'button', 'aria-label': 'View the proof full size' }, [image]);
		const inner2 = make('div', { class: 'proof-inner' }, [loaderBox, zoom]);
		const proof = make('div', { class: 'proof' }, [inner2]);
		const button = make('md-button', { variant: 'tonal', size: 'xs', icon: 'image', label: 'Show proof' });
		let loaded = false;

		image.addEventListener('load', () => loaderBox.remove());
		zoom.addEventListener('click', () => {
			openViewer(proofs.map(entry => ({ type: 'image', src: entry.proof, title: entry.name || 'Anonymous', sub: 'Review proof' })), Math.max(proofs.indexOf(review), 0));
		});
		button.addEventListener('click', () => {
			const open = proof.classList.toggle('open');

			if (open && !loaded) {
				loaded = true;
				image.src = review.proof;
			}

			button.setAttribute('label', open ? 'Hide proof' : 'Show proof');
			button.setAttribute('icon', open ? 'expand_less' : 'image');
		});

		inner.append(make('div', { class: 'review-actions' }, [button]), proof);
	}

	return make('md-card', { class: `tone review tone-${tone}`, variant: 'filled', 'data-pop': true }, [inner]);
}

// builds the review cards from the preloaded data.
async function loadReviews(tab, body, panel) {
	let reviews = data.reviews;

	if (!reviews) {
		body.append(skeletonGrid('review', 5));

		try {
			reviews = { items: await fetchReviews() };
		} catch (error) {
			reviews = { error };
		}

		data.reviews = reviews;
		body.innerHTML = '';
	}

	if (reviews.error) {
		console.error('Failed to load reviews:', reviews.error);
		loadedTabs.delete(tab.id);
		data.reviews = null;
		body.append(make('div', { class: 'empty', text: reviews.error.message || 'Unable to load reviews.' }));
		return;
	}

	const valid = reviews.items;

	if (!valid.length) {
		body.append(make('div', { class: 'empty', text: 'No reviews have been added yet.' }));
		return;
	}

	const head = panel.querySelector('.panel-head');

	if (head) {
		head.append(make('md-chip', { variant: 'assist', icon: 'star', label: `${valid.length} ${valid.length === 1 ? 'review' : 'reviews'}` }));
	}

	const proofs = valid.filter(review => review.proof);

	body.append(make('div', { class: 'review-cols' }, valid.map((review, index) => createReview(review, index, proofs))));


	revealPanel(panel);
}

// >> contact

// (what to look for in a link) -> [name, icon]. the icon is drawn as a glyph, so every card looks the same.
const PLATFORMS = [
	[/roblox\.com/i, 'Roblox', 'roblox'],
	[/discord/i, 'Discord', 'discord'],
	[/github\.com/i, 'GitHub', 'github'],
	[/youtu(\.be|be\.com)/i, 'YouTube', 'youtube'],
	[/(^|\/\/|\.)(twitter|x)\.com/i, 'X', 'x'],
	[/^mailto:/i, 'Email', 'email'],
];

function platformOf(url) {
	return PLATFORMS.find(([pattern]) => pattern.test(url || '')) || null;
}

function hostOf(url) {
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch (error) {
		return 'Link';
	}
}

// a cookie-shaped tile with the brand glyph inside. a picture file, or a material symbol, works too.
function contactIcon(contact, index) {
	const shapeName = FACE_SHAPES[(index * 2 + 1) % FACE_SHAPES.length];
	const platform = platformOf(contact.url);
	const icon = contact.icon || 'link';
	const isFile = /[./]/.test(icon) && !ICONS[icon];
	const glyph = ICONS[icon] ? icon : isFile && platform ? platform[2] : null;
	const tile = make('div', { class: 'contact-icon', 'aria-hidden': 'true' }, [make('md-shape', { name: shapeName, color: 'var(--ic-bg)' })]);

	if (glyph) {
		tile.append(make('span', { class: 'glyph', html: `<svg viewBox="0 0 24 24" focusable="false"><path fill-rule="evenodd" d="${ICONS[glyph]}"/></svg>` }));
	} else if (isFile) {
		tile.append(make('span', { class: 'glyph photo' }, [make('img', { src: icon, alt: '', draggable: 'false' })]));
	} else {
		tile.append(make('span', { class: 'material-symbols-rounded icon', text: icon }));
	}

	return tile;
}

async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		toast(`Copied ${text}`);
	} catch (error) {
		toast('Could not copy that');
	}
}

// loads the contact links from Config/contact.json.
async function loadContact(tab, body, panel) {
	let contacts = data.contacts;

	if (!contacts) {
		body.append(skeletonGrid('contact', 2));
		contacts = await fetchJson(`${CONFIG_DIR}/contact.json`, []);
		data.contacts = contacts;
		body.innerHTML = '';
	}

	if (!contacts.length) {
		body.append(make('div', { class: 'empty', text: 'No contact links have been added yet.' }));
		return;
	}

	const grid = make('div', { class: 'contact-grid' });

	contacts.forEach((contact, index) => {
		const label = contact.label || contact.url || '';
		const platform = platformOf(contact.url);
		const sub = platform ? `Open on ${platform[1]}` : hostOf(contact.url);
		const link = make('a', { class: 'sr-only', href: contact.url || '#', target: '_blank', rel: 'noopener noreferrer', text: `Open ${label}` });
		const copy = make('md-icon-button', { icon: 'content_copy', 'aria-label': `Copy ${label}`, title: 'Copy', style: 'position:relative;z-index:2' });

		copy.addEventListener('click', event => {
			event.stopPropagation();
			copyText(label);
			const box = copy.getBoundingClientRect();
			burst(box.left + box.width / 2, box.top + box.height / 2, 7);
		});

		const card = make('md-card', { class: `tone contact-card tone-${TONES[index % TONES.length]}`, variant: 'filled', interactive: true, 'data-pop': true }, [
			make('div', { class: 'card-body' }, [
				contactIcon(contact, index),
				make('div', { class: 'contact-text' }, [
					make('span', { class: 'contact-label', text: label, title: label }),
					make('span', { class: 'contact-sub', text: sub }),
				]),
				make('div', { class: 'contact-actions' }, [
					copy,
					make('span', { class: 'contact-go', 'aria-hidden': 'true' }, [make('span', { class: 'material-symbols-rounded', text: 'arrow_outward' })]),
				]),
			]),
			link,
		]);

		card.style.cursor = 'pointer';
		card.addEventListener('click', event => {
			const box = card.getBoundingClientRect();
			burst(event.clientX || box.left + box.width / 2, event.clientY || box.top + box.height / 2, 7);
			window.open(contact.url, '_blank', 'noopener,noreferrer');
		});

		grid.append(card);
	});

	body.append(grid);
	revealPanel(panel);
}

// >> theme sheet

function buildThemeSheet() {
	const sheet = $('#theme-sheet');
	const stored = () => ({ ...configTheme(), ...prefs });

	const swatches = make('div', { class: 'swatches', role: 'radiogroup', 'aria-label': 'Colour' });
	const siteSeed = configTheme().seedColor;
	const seeds = [[siteSeed, 'Site colour'], ...SEED_PRESETS.filter(([hex]) => hex.toLowerCase() !== siteSeed.toLowerCase())];

	seeds.forEach(([hex, label]) => {
		const swatch = make('button', { class: 'swatch', type: 'button', role: 'radio', style: `--sw:${hex}`, 'data-seed': hex, 'aria-label': label, title: label }, [
			make('span', { class: 'material-symbols-rounded tick', text: 'check' }),
		]);

		swatch.addEventListener('click', event => {
			changeTheme({ seedColor: hex }, { x: event.clientX, y: event.clientY });
			burst(event.clientX, event.clientY, 6);
		});

		swatches.append(swatch);
	});

	const picker = make('input', { type: 'color', value: stored().seedColor.slice(0, 7), 'aria-label': 'Pick any colour' });
	picker.addEventListener('input', () => changeTheme({ seedColor: picker.value }, null));
	swatches.append(make('label', { class: 'swatch custom', title: 'Any colour' }, [make('span', { class: 'material-symbols-rounded', style: 'color:#fff;mix-blend-mode:difference', text: 'colorize' }), picker]));

	const mode = make('md-segmented-button', {
		'aria-label': 'Colour mode',
		items: JSON.stringify([{ label: 'Auto', icon: 'brightness_auto' }, { label: 'Light', icon: 'light_mode' }, { label: 'Dark', icon: 'dark_mode' }]),
		'selected-index': '0',
	});

	mode.addEventListener('change', event => {
		const box = mode.getBoundingClientRect();
		changeTheme({ colorMode: ['auto', 'light', 'dark'][event.detail.selectedIndex] }, { x: box.left + box.width / 2, y: box.top });
	});

	const chips = make('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Palette style' });

	PALETTE_STYLES.forEach(([value, label]) => {
		const chip = make('md-chip', { variant: 'filter', label, 'data-variant': value });
		chip.addEventListener('change', event => {
			if (event.detail.selected) {
				changeTheme({ paletteVariant: value }, null);
			} else {
				syncThemeSheet();
			}
		});
		chips.append(chip);
	});

	const motion = make('md-segmented-button', {
		'aria-label': 'Motion',
		items: JSON.stringify([{ label: 'Expressive', icon: 'animation' }, { label: 'Standard', icon: 'speed' }]),
		'selected-index': '0',
	});

	motion.addEventListener('change', event => {
		const box = motion.getBoundingClientRect();
		changeTheme({ motion: ['expressive', 'standard'][event.detail.selectedIndex] }, { x: box.left + box.width / 2, y: box.top });
		toast(event.detail.selectedIndex === 0 ? 'Bouncy, springy motion' : 'Calm, subtle motion');
	});

	const close = make('md-icon-button', { icon: 'close', 'aria-label': 'Close', variant: 'tonal' });
	close.addEventListener('click', () => sheet.close());

	const reset = make('md-button', { variant: 'text', label: 'Reset', icon: 'restart_alt' });
	reset.addEventListener('click', event => {
		prefs = {};
		savePrefs(prefs);
		changeTheme({}, { x: event.clientX, y: event.clientY });
	});

	const done = make('md-button', { variant: 'filled', label: 'Done' });
	done.addEventListener('click', () => sheet.close());

	sheet.append(make('div', { class: 'sheet-body' }, [
		make('div', { class: 'sheet-head' }, [make('h2', { text: 'Make it yours' }), close]),
		make('div', {}, [make('p', { class: 'field-label', text: 'Colour mode' }), mode]),
		make('div', {}, [make('p', { class: 'field-label', text: 'Colour' }), swatches]),
		make('div', {}, [make('p', { class: 'field-label', text: 'Palette style' }), chips]),
		make('div', {}, [make('p', { class: 'field-label', text: 'Motion' }), motion]),
		make('div', { class: 'sheet-foot' }, [reset, done]),
	]));

	sheet.addEventListener('click', event => {
		if (event.target === sheet) {
			sheet.close();
		}
	});

	sheet._parts = { mode, swatches, chips, motion, picker };
}

// shows the current settings in the sheet's controls.
function syncThemeSheet() {
	const parts = $('#theme-sheet')?._parts;

	if (!parts) {
		return;
	}

	parts.mode.setAttribute('selected-index', String(['auto', 'light', 'dark'].indexOf(theme.colorMode)));
	parts.motion.setAttribute('selected-index', String(theme.motion === 'standard' ? 1 : 0));

	parts.swatches.querySelectorAll('.swatch[data-seed]').forEach(swatch => {
		const on = swatch.dataset.seed.toLowerCase() === theme.seedColor.toLowerCase();
		swatch.classList.toggle('on', on);
		swatch.setAttribute('aria-checked', String(on));
	});

	parts.chips.querySelectorAll('md-chip').forEach(chip => {
		chip.toggleAttribute('selected', chip.dataset.variant === theme.paletteVariant);
	});

	parts.picker.value = theme.seedColor.slice(0, 7);
}

function buildFab() {
	const fab = $('#fab');

	if (!theme.themePicker) {
		fab.hidden = true;
		return;
	}

	buildThemeSheet();

	const sheet = $('#theme-sheet');
	const button = make('md-fab', { size: 'medium', color: 'tertiary-container', icon: 'palette', label: 'Make it yours', expanded: true, 'aria-label': 'Open the theme settings' });

	button.addEventListener('click', () => {
		syncThemeSheet();
		sheet.showModal();
	});

	fab.append(button);

	// the label folds away after a moment, and comes back when you point at it.
	// (the width changes under the pointer, so the folding is debounced: no flicker, and no re-render on every jiggle)
	let folding = 0;
	let open = true;

	const setOpen = value => {
		clearTimeout(folding);

		if (open !== value) {
			open = value;
			button.setAttribute('expanded', value ? '' : 'false');
		}
	};

	const collapse = (delay = 0) => {
		clearTimeout(folding);
		folding = setTimeout(() => setOpen(false), delay);
	};

	const expand = () => setOpen(true);

	collapse(4500);

	window.addEventListener('scroll', () => collapse(), { once: true, passive: true });

	button.addEventListener('pointerenter', expand);
	button.addEventListener('pointerleave', () => collapse(450));
	button.addEventListener('focus', expand);
	button.addEventListener('blur', () => collapse());
}

function buildLightbox() {
	const dialog = $('#lightbox');
	dialog.innerHTML = '';

	const title = make('h3');
	const sub = make('small');
	const count = make('span', { class: 'viewer-count', 'aria-live': 'polite' });
	const close = make('md-icon-button', { icon: 'close', 'aria-label': 'Close', variant: 'tonal' });
	const prev = make('md-icon-button', { icon: 'chevron_left', 'aria-label': 'Previous', variant: 'tonal', size: 'large', class: 'viewer-nav prev' });
	const next = make('md-icon-button', { icon: 'chevron_right', 'aria-label': 'Next', variant: 'tonal', size: 'large', class: 'viewer-nav next' });
	const media = make('div', { class: 'viewer-media' });
	const dots = make('div', { class: 'viewer-dots', role: 'tablist', 'aria-label': 'Choose one' });

	dialog.append(
		make('div', { class: 'viewer-top' }, [make('div', { class: 'viewer-title' }, [title, sub]), count, close]),
		make('div', { class: 'viewer-stage' }, [prev, media, next]),
		dots
	);

	close.addEventListener('click', () => dialog.close());
	prev.addEventListener('click', () => stepViewer(-1));
	next.addEventListener('click', () => stepViewer(1));

	// clicking the dark area around the picture closes it.
	dialog.addEventListener('click', event => {
		if (event.target === dialog) {
			dialog.close();
		}
	});

	dialog.addEventListener('keydown', event => {
		if (event.key === 'ArrowRight') {
			stepViewer(1);
		} else if (event.key === 'ArrowLeft') {
			stepViewer(-1);
		} else if (event.key === 'Home') {
			goViewer(0);
		} else if (event.key === 'End') {
			goViewer(viewer.entries.length - 1);
		}
	});

	// swipe on touch screens.
	media.addEventListener('pointerdown', event => {
		viewer.startX = event.pointerType === 'mouse' ? null : event.clientX;
	});

	media.addEventListener('pointerup', event => {
		if (viewer.startX === null) {
			return;
		}

		const dx = event.clientX - viewer.startX;
		viewer.startX = null;

		if (Math.abs(dx) > 50) {
			stepViewer(dx < 0 ? 1 : -1);
		}
	});

	// closing stops a playing video.
	dialog.addEventListener('close', () => media.replaceChildren());

	viewer.dialog = dialog;
	viewer.parts = { media, title, sub, count, prev, next, dots };
}

// >> boot: load everything first

function bootProgress(fraction, label) {
	window.__boot?.progress(fraction, label);
}

// loads and decodes a picture. never rejects: a missing picture must not hold the page back.
function preloadImage(src, timeout = 8000) {
	return new Promise(resolve => {
		if (!src) {
			resolve(false);
			return;
		}

		const image = new Image();
		const timer = setTimeout(() => resolve(false), timeout);
		const done = ok => {
			clearTimeout(timer);
			resolve(ok);
		};

		image.onload = () => (image.decode ? image.decode().catch(() => {}) : Promise.resolve()).then(() => done(true));
		image.onerror = () => done(false);
		image.src = src;
	});
}

// every page, the reviews (with their pictures), the list of work and the contact links are fetched while the splash is up.
async function preloadAll() {
	let expected = 0;
	let finished = 0;

	const task = (label, work) => {
		expected++;
		bootProgress(0.08 + 0.88 * (finished / expected), label);

		return Promise.resolve().then(work).catch(error => console.error(`preload: ${label}`, error)).then(value => {
			finished++;
			bootProgress(0.08 + 0.88 * (finished / expected), label);

			return value;
		});
	};

	const pageTabs = tabList.filter(tab => !['work', 'reviews', 'contact'].includes(tab.type));
	const jobs = [
		task('Getting the fonts ready', () => Promise.all([
			document.fonts?.load("24px 'Material Symbols Rounded'", 'home'),
			document.fonts?.load("24px 'Material Symbols Outlined'", 'home'),
			document.fonts?.load("700 24px 'Google Sans'", 'Numan'),
			document.fonts?.load("400 16px 'Google Sans'", 'Numan'),
		]).then(() => document.fonts?.ready)),
		site.avatar ? task('Loading the portrait', () => preloadImage(site.avatar)) : null,
		...pageTabs.map(tab => task(`Loading ${tab.label || tab.id}`, async () => {
			data.pages.set(tab.id, await fetchJson(`${CONFIG_DIR}/pages/${tab.id}.json`, null));
		})),
	];

	if (tabList.some(tab => tab.type === 'contact')) {
		jobs.push(task('Loading contact links', async () => {
			data.contacts = await fetchJson(`${CONFIG_DIR}/contact.json`, []);
		}));
	}

	if (tabList.some(tab => tab.type === 'work')) {
		jobs.push(task('Finding the proof of work', async () => {
			try {
				data.work = { files: await getWorkFiles() };
			} catch (error) {
				data.work = { error };
			}
		}));
	}

	if (tabList.some(tab => tab.type === 'reviews')) {
		jobs.push(task('Loading the reviews', async () => {
			try {
				data.reviews = { items: await fetchReviews(review => preloadImage(review.pfp, 6000)) };
			} catch (error) {
				data.reviews = { error };
			}
		}));
	}

	// never wait more than a few seconds: whatever is missing loads when its tab opens.
	await Promise.race([Promise.all(jobs.filter(Boolean)), new Promise(resolve => setTimeout(resolve, 12000))]);
}

// >> start

function showFailure(message) {
	const boot = $('#boot');
	boot.innerHTML = '';
	boot.append(make('div', { class: 'notice', style: 'max-width:520px;padding:24px;text-align:center;line-height:1.6;font-family:system-ui,sans-serif', html: message }));
	document.documentElement.classList.remove('booting');
	boot.style.opacity = '1';
	boot.style.visibility = 'visible';
	boot.style.pointerEvents = 'auto';
}

async function init() {
	bootProgress(0.03, 'Loading the components');

	try {
		md3 = await import('./vendor/md3e.js');
	} catch (error) {
		console.error(error);
		showFailure('<b>The page could not load its components.</b><br>Make sure the <code>Site</code> folder is uploaded next to <code>index.html</code>.');
		return;
	}

	bootProgress(0.06, 'Reading the settings');

	const [siteData, seoData, tabData] = await Promise.all([
		fetchJson(`${CONFIG_DIR}/site.json`, null),
		fetchJson(`${CONFIG_DIR}/seo.json`, {}),
		fetchJson(`${CONFIG_DIR}/tabs.json`, null),
	]);

	if (!siteData || !Array.isArray(tabData)) {
		showFailure(window.location.protocol === 'file:'
			? '<b>The site could not load its settings.</b><br>This page was opened straight from the file system, which browsers block. Start the test server: run the editor and press <i>Start server</i>.'
			: '<b>The site could not load its settings.</b><br>Config/site.json was not found. Make sure the Config folder is uploaded next to index.html.');
		return;
	}

	site = siteData;
	seo = seoData || {};
	tabList = tabData.filter(tab => tab.enabled !== false && tab.id);

	if (!tabList.length) {
		tabList = [{ id: 'home', label: 'Home', type: 'page' }];
	}

	window.__boot?.setName(site.name || '');

	applyFont();
	applyTheme();

	// everything (pages, reviews, work, contact, the portrait) loads here, behind the splash.
	await preloadAll();

	bootProgress(0.97, 'Building the pages');

	renderHeader();
	buildBackdrop();
	buildNav();
	buildPanels();
	buildFab();
	buildLightbox();

	// the drifting shapes + cursor cookie start now, BEHIND the splash (their worker needs a moment), so nothing hitches when it lifts.
	startFx();

	// a flag on <html> while any dialog is open: the background stops moving (nobody can see it).
	new MutationObserver(() => document.documentElement.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]')))).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

	$('#year').textContent = new Date().getFullYear();
	$('#foot-name').textContent = site.name || '';

	// every tab is built now, so switching tabs never waits for anything.
	await Promise.all(tabList.map(tab => {
		loadTab(tab, $(`#tab-${tab.id}`));

		return tabPromises.get(tab.id);
	}));

	openHashTab();
	settleLiquid();
	bootProgress(1, 'Ready');

	// the bar runs to the end, then the splash lifts and the page springs in.
	const reveal = () => {
		document.documentElement.classList.remove('booting');
		settleLiquid();
		springIn(document.querySelectorAll('#panels .panel.active [data-pop]'), { from: 30, step: 60, max: 12 });
	};

	if (window.__boot) {
		let revealed = false;
		const once = () => {
			if (!revealed) {
				revealed = true;
				reveal();
			}
		};

		// the bar has arrived: do the layout work NOW, while the splash is still opaque and the loader keeps turning,
		// so the fade that follows has nothing left to compute.
		window.__boot.finish(() => {
			settleLiquid();
			document.body.getBoundingClientRect();
			setTimeout(once, 280);
		});
		setTimeout(once, 2500);   // whatever happens, the splash never stays
	} else {
		reveal();
	}
}

// the drifting shapes + cursor follower + trail load after the page is up, so they never slow the loading.
function startFx() {
	import('./fx.js').then(module => {
		fxRef = module.initFx({
			shapes: theme.shapes !== false,
			colors: () => ({
				primary: cssVar('--md-sys-color-primary'),
				secondary: cssVar('--md-sys-color-secondary'),
				tertiary: cssVar('--md-sys-color-tertiary'),
				primaryContainer: cssVar('--md-sys-color-primary-container'),
				tertiaryContainer: cssVar('--md-sys-color-tertiary-container'),
				secondaryContainer: cssVar('--md-sys-color-secondary-container'),
			}),
		});
	}).catch(error => console.error('fx', error));
}

window.addEventListener('hashchange', () => {
	if (tabList.length) {
		openHashTab();
	}
});

init();
