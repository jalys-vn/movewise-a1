'use strict';
(() => {
  const base = document.currentScript.src;
  const infoIcon = '<svg class="mw-info-icon" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>';
  const logoUrl = new URL('image-removebg.png', base).href;
  for (const image of document.querySelectorAll('header .mw-logo, footer .mw-logo')) image.src = logoUrl;
  const headerLogo = document.querySelector('.mw-header .mw-logo');
  if (headerLogo) {
    const brand = document.createElement('span');
    brand.style.cssText = 'display:inline-flex;align-items:center;gap:6px;white-space:nowrap';
    headerLogo.before(brand);
    brand.append(headerLogo, 'Prototype');
  }
  const account = document.querySelector('.mw-account');
  if (account) account.innerHTML = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg>Mon Espace';
  const footer = document.querySelector('.mw-footer');
  footer?.querySelector('.mw-footer-grid > div:first-child > p')?.remove();
  footer?.querySelector('.mw-footer-bottom')?.remove();
  for (const file of ['navigation.css', 'desktop.css', 'polish.css']) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL(file, base).href + '?v=7';
    document.head.append(link);
  }
  function updateTickets() {
    const step = document.body.dataset.step;
    if (step !== '0' && step !== '1') return;
    const eyebrow = document.querySelector('main .grid .card .eyebrow');
    if (eyebrow && !eyebrow.nextElementSibling?.classList.contains('mw-carrier')) {
      const img = document.createElement('img');
      img.className = 'mw-carrier';
      img.alt = step === '0' ? 'SNCF' : 'FlixBus';
      img.src = new URL(step === '0' ? 'sncf.svg' : 'flixbus.svg', base).href;
      eyebrow.after(img);
    }
    const priceRow = [...document.querySelectorAll('main .grid .card:first-child .row')].find(row => !row.classList.contains('option') && row.firstElementChild?.textContent === 'Prix du billet');
    if (priceRow && !priceRow.querySelector('.mw-price-note')) {
      const note = document.createElement('small');
      note.className = 'mw-price-note';
      note.innerHTML = infoIcon + '<span>(frais de service inclus)</span>';
      priceRow.firstElementChild.append(note);
    }
    const meta = document.querySelector('main .trip .muted');
    if (meta && !meta.classList.contains('mw-trip-meta')) {
      const items = meta.textContent.split(' · ').map(text => {
        const item = document.createElement('span');
        item.textContent = text;
        return item;
      });
      meta.classList.add('mw-trip-meta');
      meta.replaceChildren(...items);
    }
    if (step === '0') {
      const next = document.querySelector('main .actions a.cta');
      if (next) {
        next.textContent = 'Continuer →';
        next.setAttribute('aria-label', 'Continuer vers le billet bus');
      }
    }
    const bag = document.querySelector('body[data-step="1"] input[data-option="bagage"]')?.closest('label');
    if (bag) bag.parentElement.append(bag);
  }
  function updateRecap() {
    const recap = document.querySelector('body[data-step="2"] main .recap');
    if (!recap) return;
    for (const value of recap.querySelectorAll('dd')) {
      if (value.textContent === 'camille@example.invalid') value.textContent = 'camille@example.com';
    }
    const traveler = recap.querySelector(':scope > .card:nth-child(2)');
    const actions = recap.querySelector(':scope > .actions');
    if (traveler && actions) {
      const column = document.createElement('div');
      traveler.before(column);
      column.append(traveler, actions);
    }
  }
  function simplifyStepLabels() {
    for (const item of document.querySelectorAll('main nav[aria-label="Étapes de réservation"] ol > li')) {
      const label = item.querySelector('a, span') || item;
      for (const node of label.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) node.data = node.data.replace(/^[123]\.\s+/, '');
      }
    }
  }
  function refresh() { updateTickets(); updateRecap(); simplifyStepLabels(); }
  refresh();
  addEventListener('pageshow', event => { if (event.persisted) refresh(); });
})();
