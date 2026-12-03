// Keep audio from separate project clips from playing over one another.
document.addEventListener('play', (event) => {
  if (!(event.target instanceof HTMLVideoElement)) return;
  for (const video of document.querySelectorAll('video')) {
    if (video !== event.target && !video.paused) video.pause();
  }
}, true);
