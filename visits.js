// Cosmetic analytics preference, not authentication or proof of ownership.
(() => {
  if (window.location.hostname !== 'martinmontesdeoca.github.io') return;
  const counter = document.getElementById('visitCount');
  if (!counter) return;
  const counterBase = 'https://hits.sh/martinmontesdeoca.github.io/portfolio-2026-12-03-r2';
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
  // Keep the explicit exclusion on reload even when browser storage is blocked.
  if (excluded) url.searchParams.set('owner', '1');
  else if (owner === '0') url.searchParams.delete('owner');
  if (url.href !== window.location.href) {
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }
  if (excluded) {
    const status = document.createElement('span');
    status.className = 'owner-visit-status';
    status.textContent = 'Your visits are excluded';
    const statistics = document.createElement('a');
    statistics.href = counterBase + '/';
    statistics.textContent = 'Visit statistics';
    statistics.title = 'Owner view: visits from this browser are excluded';
    statistics.target = '_blank';
    statistics.rel = 'noopener noreferrer';
    counter.parentElement?.replaceChildren(status, statistics);
    return;
  }
  // A fresh key starts a new period without changing the historical counter.
  counter.addEventListener('load', () => { counter.hidden = false; });
  counter.addEventListener('error', () => { counter.hidden = true; });
  counter.src = counterBase + '.svg?style=flat&label=%20&color=293647&labelColor=293647';
})();
