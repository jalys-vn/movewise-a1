'use strict';
(() => {
  const template = document.getElementById('journey-summary');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('recap-layout.css', document.currentScript.src).href;
  document.head.append(stylesheet);
  function completeRecap() {
    const recap = document.querySelector('#main .recap');
    const price = recap?.querySelector(':scope > [aria-label="Détail du prix"]');
    if (!template || !price || recap.querySelector('.journey-summary')) return;
    price.before(template.content.cloneNode(true));
    price.classList.add('price-summary');
    const title = document.createElement('h2');
    title.textContent = 'Détail du prix';
    price.prepend(title);
    let group;
    for (const row of price.querySelectorAll(':scope > .row')) {
      const label = row.firstElementChild;
      if (row.classList.contains('indent')) {
        group?.append(row);
        continue;
      }
      group = null;
      const match = label?.textContent.match(/^Billet (train|bus) · /);
      if (!match) continue;
      group = document.createElement('section');
      group.className = 'fare-group';
      row.before(group);
      const heading = document.createElement('h3');
      heading.textContent = `Billet ${match[1]}`;
      label.replaceWith(heading);
      group.append(row);
    }
    const actions = recap.querySelector('.actions');
    const wrapper = actions?.parentElement;
    const traveler = wrapper?.querySelector(':scope > .card');
    if (!traveler) return;
    const journey = recap.querySelector('.journey-summary');
    traveler.classList.replace('card', 'traveler-band');
    wrapper.classList.add('journey-column');
    recap.prepend(traveler);
    price.after(wrapper);
    wrapper.prepend(journey);
    recap.classList.add('recap-two-columns');
  }
  completeRecap();
  addEventListener('pageshow', event => { if (event.persisted) completeRecap(); });
})();
