// Count production page loads only; keep previews out of the public total.
if (window.location.hostname === 'martinmontesdeoca.github.io') {
  const counter = document.getElementById('visitCount');
  counter.addEventListener('load', () => { counter.hidden = false; });
  counter.addEventListener('error', () => { counter.hidden = true; });
  counter.src = 'https://hits.sh/martinmontesdeoca.github.io.svg?style=flat&label=visits&color=293647&labelColor=161f2c';
}
