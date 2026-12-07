'use strict';
const buttons = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-category]')];
function filterBy(category) {
  let shown = 0;
  for (const card of cards) {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) shown++;
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  document.querySelector('#filter-status').textContent = shown + (shown === 1 ? ' project' : ' projects') + ' shown';
}
for (const button of buttons) button.addEventListener('click', () => filterBy(button.dataset.filter));
filterBy('all');
