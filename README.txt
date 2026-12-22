Martin Montes de Oca — Portfolio website

GitHub: https://github.com/martinmontesdeoca
LinkedIn: https://www.linkedin.com/in/martin-montes-de-oca-88b43193/

GitHub Pages deployment:
Before publishing CSS or shared JavaScript changes, run node scripts/version-assets.mjs. It adds a content version to each resource URL so browsers request updated assets. Check with node scripts/version-assets.mjs --check.

1. Upload index.html, visits.js, and the assets and projects folders to the ROOT of the repository martinmontesdeoca.github.io.
2. Settings > Pages > Deploy from a branch > main > /(root).
3. Open https://martinmontesdeoca.github.io/ once deployment completes.

Featured projects: the home carousel rotates every 7 seconds, with manual selection and a pause control. It stops on keyboard focus and respects reduced-motion preferences. Without JavaScript, the first project remains available.

Video assets load on demand. GitHub may reject individual files over 100 MB.

Extraction Point:
The home project card and featured carousel link to projects/extraction-point.html, which describes PC VR (Meta Quest 3 connected to Windows), native Windows, desktop web and mobile web. The browser demo is hosted at https://extraction-point-shooter.netlify.app/.
assets/extraction-point/Darsena-VR-LinkedIn-Demo.mp4 is the original 35-second video (46,432,585 bytes), with its audio preserved and no re-encoding. SHA-256: 5aa1d9a2b26973a6bfd8c7caf60b58ceb2a9f23678474a3083719f47c8eb497b.
The video uses preload="none" and assets/video-loading.js for an animated buffering indicator and connection/format errors. Reduced-motion preferences disable the spinner animation.
Run node --test scripts/video-loading.test.cjs for the loading indicator's playback, buffering, pause, error and retry regressions.
