(() => {
  for (const player of document.querySelectorAll('[data-video-player]')) {
    const video = player.querySelector('video');
    const indicator = player.querySelector('[data-video-loading]');
    const message = player.querySelector('[data-video-message]');
    if (!video || !indicator || !message) continue;

    function update(loading, failed = false) {
      indicator.hidden = !loading && !failed;
      player.setAttribute('aria-busy', String(loading));
      indicator.classList.toggle('video-loading-error', failed);
      message.textContent = failed
        ? 'Video could not load. Check your connection or use the download link below.'
        : 'Loading video…';
    }
    function waiting() {
      if (!video.error) update(!video.paused && video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA);
    }
    // preload="none" can emit loadstart before any play request; keep the poster clear.
    for (const event of ['loadstart', 'play', 'waiting', 'stalled', 'seeking']) {
      video.addEventListener(event, waiting);
    }
    for (const event of ['canplay', 'playing', 'seeked', 'pause', 'ended', 'emptied', 'abort']) {
      video.addEventListener(event, () => { if (!video.error) update(false); });
    }
    video.addEventListener('error', () => update(false, true));
    for (const source of video.querySelectorAll('source')) {
      source.addEventListener('error', () => update(false, true));
    }
  }
})();
