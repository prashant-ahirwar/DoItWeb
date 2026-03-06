/* DoIt Landing Page — script.js */

(function () {
	'use strict';

	// Download button: show "Downloading…" feedback for 1.4 s
	const downloadBtn = document.querySelector('#downloadBtn');
	if (!downloadBtn) return;

	const originalLabel = downloadBtn.textContent || 'Download for Windows';
	let busy = false;

	downloadBtn.addEventListener('click', () => {
		if (busy) return;
		busy = true;
		downloadBtn.classList.add('is-busy');
		downloadBtn.textContent = 'Downloading…';
		setTimeout(() => {
			downloadBtn.classList.remove('is-busy');
			downloadBtn.textContent = originalLabel;
			busy = false;
		}, 1400);
	});
})();
