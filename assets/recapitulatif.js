'use strict';
(() => {
  const template = document.getElementById('journey-summary');
  function completeRecap() {
    const recap = document.querySelector('#main .recap');
    const price = recap?.querySelector(':scope > [aria-label="Détail du prix"]');
    if (!template || !price || recap.querySelector('.journey-summary')) return;
    price.before(template.content.cloneNode(true));
    price.classList.add('price-summary');
    const title = document.createElement('h2');
    title.textContent = 'Détail du prix';
    price.prepend(title);
  }
  completeRecap();
  addEventListener('pageshow', event => { if (event.persisted) completeRecap(); });
})();
