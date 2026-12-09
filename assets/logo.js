'use strict';
(() => {
  const base = document.currentScript.src;
  const logoUrl = new URL('image-removebg.png', base).href;
  for (const image of document.querySelectorAll('header .mw-logo, footer .mw-logo')) image.src = logoUrl;
  const headerLogo = document.querySelector('.mw-header .mw-logo');
  if (headerLogo) {
    const brand = document.createElement('span');
    brand.style.cssText = 'display:inline-flex;align-items:center;gap:6px;white-space:nowrap';
    headerLogo.before(brand);
    brand.append(headerLogo, 'Prototype');
  }
  const footer = document.querySelector('.mw-footer');
  footer?.querySelector('.mw-footer-grid > div:first-child > p')?.remove();
  footer?.querySelector('.mw-footer-bottom')?.remove();
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('navigation.css', base).href;
  document.head.append(css);
  const desktop = document.createElement('link');
  desktop.rel = 'stylesheet';
  desktop.href = new URL('desktop.css', base).href;
  document.head.append(desktop);
  function orderBusOptions() {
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
  orderBusOptions();
  updateRecap();
  simplifyStepLabels();
  addEventListener('pageshow', event => { if (event.persisted) { orderBusOptions(); updateRecap(); simplifyStepLabels(); } });
})();
