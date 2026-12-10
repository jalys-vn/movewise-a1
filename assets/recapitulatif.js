'use strict';
(() => {
  const template = document.getElementById('journey-summary');
  const infoIcon = '<svg class="mw-info-icon" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>';
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('recap-layout.css', document.currentScript.src).href + '?v=5';
  document.head.append(stylesheet);
  const layout = document.createElement('style');
  layout.textContent = `.recap-heading { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin:24px 0; }
.recap-heading h1 { margin:0; }
.recap-heading .mw-cancel { display:inline-flex; align-items:center; gap:8px; margin-inline-start:auto; padding:11px 16px; border:1px solid #e3b5b0; border-radius:12px; background:#fbe4e1; color:#8c2f28; font:inherit; font-weight:700; white-space:nowrap; cursor:pointer; }
.recap-heading .mw-cancel:hover { background:#f6d0cb; }
.recap-heading .mw-cancel svg { flex:none; }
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
      if (label?.textContent === 'Frais de réservation') {
        label.textContent = 'Frais de service';
        label.classList.add('mw-fee-label');
        label.insertAdjacentHTML('afterbegin', infoIcon);
      }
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
    for (const amountCell of price.querySelectorAll(':scope > .fare-group > .row:first-child > span:last-child, :scope > .row > span:last-child')) {
      amountCell.classList.add('mw-pill');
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
      travelerTitle.innerHTML = '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#175b3a" stroke-width="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg><span>Informations</span>';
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
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'mw-cancel';
      cancel.setAttribute('aria-label', 'Annuler et recommencer depuis le billet train');
      cancel.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Annuler</span>';
      cancel.addEventListener('click', () => {
        try { sessionStorage.removeItem('movewise-a1-v1'); } catch {}
        location.assign('index.html');
      });
      back.remove();
      bar.append(h1, cancel);
      if (wasFocused) h1.focus({preventScroll:true});
    }
  }
  completeRecap();
  addEventListener('pageshow', event => { if (event.persisted) completeRecap(); });
})();
