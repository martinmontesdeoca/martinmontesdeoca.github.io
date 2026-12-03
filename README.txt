Martin Montes de Oca — Portfolio website

GitHub: https://github.com/martinmontesdeoca
LinkedIn: https://www.linkedin.com/in/martin-montes-de-oca-88b43193/

GitHub Pages deployment:
Before publishing CSS or shared JavaScript changes, run node scripts/version-assets.mjs. It adds a content version to each resource URL so browsers request updated assets. Check with node scripts/version-assets.mjs --check.

1. Upload index.html, visits.js, and the assets and projects folders to the ROOT of the repository martinmontesdeoca.github.io.
2. Settings > Pages > Deploy from a branch > main > /(root).
3. Open https://martinmontesdeoca.github.io/ once deployment completes.

Featured projects: the home carousel rotates every 7 seconds, with manual selection and a pause control. It stops on keyboard focus and respects reduced-motion preferences. Without JavaScript, the first project remains available.

Visit counter: production page loads are counted with Hits, not unique visitors. The counting period was reset on December 3, 2026 using the key martinmontesdeoca.github.io/portfolio-2026-12-03-r2. It starts with zero recorded loads; the first non-excluded public page load increments it to one. Local previews do not count. The previous counter's history is retained separately. Verify the deployment through HTML/JS downloads and the read-only statistics API, avoiding badge loads that would count as visits. visits.js is content-versioned like the other shared assets.

Exclude your own visits: bookmark https://martinmontesdeoca.github.io/?owner=1 in each browser/device you use. The cosmetic preference is saved locally and owner=1 stays in the address so reloads remain excluded even with blocked storage. A saved exclusion also adds owner=1 to the current URL. The footer explicitly says Your visits are excluded and replaces the incrementing badge with a Visit statistics link. This is not an authenticated admin mode. Incognito or clearing site data requires using the owner bookmark again. To resume counting, open https://martinmontesdeoca.github.io/?owner=0. GitHub's repository traffic metrics do not measure the published Pages site.

The video asset is large (~82 MB); GitHub may reject files over 100 MB.
