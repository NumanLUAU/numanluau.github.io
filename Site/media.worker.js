// The media worker: everything heavy about pictures happens here, never on the page's main thread.
//
//   {type:'thumb', id, url, width}   fetches a picture and sends back a SMALL webp copy (a card shows ~400 px: decoding a
//                                    1920 px png for that wastes ~8 MB of memory per card)
//   {type:'frame', id, bitmap, width} the first frame of a video (an ImageBitmap the page made) -> a small webp poster
//   {type:'fetch', id, url}          the raw file (kept for completeness)
//
// the answer is {id, blob} or {id, error}.
async function shrink(source, width) {
	const scale = Math.min(1, width / source.width);
	const w = Math.max(1, Math.round(source.width * scale));
	const h = Math.max(1, Math.round(source.height * scale));
	const canvas = new OffscreenCanvas(w, h);
	const g = canvas.getContext('2d');

	g.imageSmoothingQuality = 'high';
	g.drawImage(source, 0, 0, w, h);

	try {
		return await canvas.convertToBlob({ type: 'image/webp', quality: 0.82 });
	} finally {
		source.close?.();
	}
}

self.onmessage = async event => {
	const m = event.data;

	try {
		if (m.type === 'frame') {
			self.postMessage({ id: m.id, blob: await shrink(m.bitmap, m.width) });
			return;
		}

		const response = await fetch(m.url);

		if (!response.ok) {
			throw new Error(`${response.status}`);
		}

		const blob = await response.blob();

		if (m.type === 'thumb') {
			// decode straight to the small size (the full-size bitmap never exists)
			const bitmap = await createImageBitmap(blob, { resizeWidth: m.width, resizeQuality: 'medium' });
			self.postMessage({ id: m.id, blob: await shrink(bitmap, m.width) });
		} else {
			self.postMessage({ id: m.id, blob });
		}
	} catch (error) {
		self.postMessage({ id: m.id, error: String((error && error.message) || error) });
	}
};
