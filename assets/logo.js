'use strict';
(() => {
  const base = document.currentScript.src;
  const logoUrl = new URL('image-removebg.png', base).href;
  for (const image of document.querySelectorAll('header .mw-logo, footer .mw-logo')) image.src = logoUrl;
  const footer = document.querySelector('.mw-footer');
  footer?.querySelector('.mw-footer-grid > div:first-child > p')?.remove();
  const signature = footer?.querySelector('.mw-footer-bottom');
  if (signature) signature.textContent = 'MoveWise · Prototype';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('navigation.css', base).href;
  document.head.append(css);
})();
