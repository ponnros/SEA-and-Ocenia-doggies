'use strict';

const toolbar = document.querySelector('#toolbar');
const query = document.querySelector('#query');
const filters = [...toolbar.querySelectorAll('[data-region]')];
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const cards = [...document.querySelectorAll('#cards article')].map(element => ({
  element,
  region: element.dataset.region,
  text: [...element.querySelectorAll('h3, p')].map(node => node.textContent).join(' ').toLowerCase()
}));

let region = 'all';

function render() {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;

  for (const { element, region: cardRegion, text } of cards) {
    const matches = (region === 'all' || region === cardRegion) &&
      words.every(word => text.includes(word));
    element.hidden = !matches;
    if (matches) count += 1;
  }

  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.region === region));
  }
  empty.hidden = count > 0;
  results.textContent = `${count} ${count === 1 ? 'breed' : 'breeds'}`;
}

for (const button of filters) {
  button.addEventListener('click', () => {
    region = button.dataset.region;
    render();
  });
}
query.addEventListener('input', render);
document.querySelector('#reset').addEventListener('click', () => {
  query.value = '';
  region = 'all';
  render();
  query.focus();
});

toolbar.hidden = false;
render();
