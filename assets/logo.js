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
    brand.append(headerLogo, '· Prototype');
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
  function updateRecapEmail() {
    for (const value of document.querySelectorAll('body[data-step="2"] main dd')) {
      if (value.textContent === 'camille@example.invalid') value.textContent = 'camille@example.com';
    }
  }
  orderBusOptions();
  updateRecapEmail();
  addEventListener('pageshow', event => { if (event.persisted) { orderBusOptions(); updateRecapEmail(); } });
})();
