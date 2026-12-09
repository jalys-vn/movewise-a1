'use strict';
(() => {
  const template = document.getElementById('journey-summary');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('recap-layout.css', document.currentScript.src).href;
  document.head.append(stylesheet);
  const layout = document.createElement('style');
  layout.textContent = `.recap-heading { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin:24px 0; }
.recap-heading h1 { margin:0; }
.recap-heading .mw-back { margin-inline-start:auto; white-space:nowrap; }
.recap .traveler-band dl { text-align:center; }
@media (min-width:1200px) { .recap.recap-two-columns .traveler-band dl { grid-template-columns:repeat(4,minmax(0,1fr)); } }`;
  document.head.append(layout);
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
      if (label?.textContent === 'Frais de réservation') label.textContent = 'Frais de service';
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
    const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
    const amount = node => Number(node.textContent.replace(/[^\d,]/g, '').replace(',', '.'));
    for (const fare of price.querySelectorAll('.fare-group')) {
      const options = fare.querySelectorAll('.indent');
      const head = fare.firstElementChild;
      if (!options.length || !head) continue;
      const base = amount(head.lastElementChild);
      const total = base + [...options].reduce((sum, option) => sum + amount(option.lastElementChild), 0);
      const line = document.createElement('div');
      line.className = 'row base-price';
      line.innerHTML = '<span>Prix du billet</span><span></span>';
      line.lastElementChild.textContent = eur.format(base);
      head.after(line);
      head.lastElementChild.textContent = eur.format(total);
    }
    const actions = recap.querySelector('.actions');
    const wrapper = actions?.parentElement;
    const traveler = wrapper?.querySelector(':scope > .card');
    if (!traveler) return;
    const journey = recap.querySelector('.journey-summary');
    const [train, bus] = journey.querySelectorAll('.journey-leg h3');
    train.textContent = 'Train · SNCF · 3 h 25';
    bus.textContent = 'Bus · FlixBus · 1 h 15';
    for (const field of traveler.querySelectorAll('dt')) {
      if (field.textContent === 'Nom' && field.nextElementSibling) field.nextElementSibling.textContent = 'Montaigne';
    }
    traveler.classList.replace('card', 'traveler-band');
    const travelerTitle = traveler.querySelector('h2');
    if (travelerTitle) {
      travelerTitle.setAttribute('aria-label', 'Informations du voyageur');
      travelerTitle.innerHTML = 'Informations<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#175b3a" stroke-width="1.7" style="display:block;margin-top:6px"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>';
    }
    wrapper.classList.add('journey-column');
    recap.prepend(traveler);
    price.after(wrapper);
    wrapper.prepend(journey);
    recap.classList.add('recap-two-columns');
    const back = actions.querySelector('a[href="billet-bus.html"]');
    const h1 = document.querySelector('#main > h1');
    if (back && h1) {
      const wasFocused = document.activeElement === h1;
      const bar = document.createElement('div');
      bar.className = 'recap-heading';
      h1.before(bar);
      back.textContent = '← Retour';
      back.setAttribute('aria-label', 'Retour au billet bus');
      bar.append(h1, back);
      if (wasFocused) h1.focus({preventScroll:true});
    }
  }
  completeRecap();
  addEventListener('pageshow', event => { if (event.persisted) completeRecap(); });
})();
