// Count production page loads only; keep previews out of the public total.
// A fresh key starts a new counting period without changing the historical counter.
if (window.location.hostname === 'martinmontesdeoca.github.io') {
  const counter = document.getElementById('visitCount');
  counter.addEventListener('load', () => { counter.hidden = false; });
  counter.addEventListener('error', () => { counter.hidden = true; });
  counter.src = 'https://hits.sh/martinmontesdeoca.github.io/portfolio-2026-12-03.svg?style=flat&label=%20&color=293647&labelColor=293647';
}
