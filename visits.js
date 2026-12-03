// Cosmetic analytics preference, not authentication or proof of ownership.
(() => {
  if (window.location.hostname !== 'martinmontesdeoca.github.io') return;
  const counter = document.getElementById('visitCount');
  if (!counter) return;
  const url = new URL(window.location.href);
  const owner = url.searchParams.get('owner');
  let excluded = owner === '1';
  try {
    if (owner === '1') localStorage.setItem('portfolio.visits.exclude', '1');
    else if (owner === '0') localStorage.removeItem('portfolio.visits.exclude');
    else excluded = localStorage.getItem('portfolio.visits.exclude') === '1';
  } catch {
    console.warn('Visit exclusion could not be stored; use ?owner=1 for this visit.');
  }
  if (owner === '1' || owner === '0') {
    url.searchParams.delete('owner');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }
  if (excluded) {
    const statistics = document.createElement('a');
    statistics.href = 'https://hits.sh/martinmontesdeoca.github.io/portfolio-2026-12-03/';
    statistics.textContent = 'Visit statistics';
    statistics.title = 'Owner view: visits from this browser are excluded';
    statistics.target = '_blank';
    statistics.rel = 'noopener noreferrer';
    counter.parentElement?.replaceChildren(statistics);
    return;
  }
  // A fresh key starts a new period without changing the historical counter.
  counter.addEventListener('load', () => { counter.hidden = false; });
  counter.addEventListener('error', () => { counter.hidden = true; });
  counter.src = 'https://hits.sh/martinmontesdeoca.github.io/portfolio-2026-12-03.svg?style=flat&label=%20&color=293647&labelColor=293647';
})();
