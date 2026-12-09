'use strict';
for (const image of document.querySelectorAll('header .mw-logo, footer .mw-logo')) {
  const local = new Image();
  local.className = image.className;
  local.alt = image.alt;
  local.addEventListener('load', () => {
    const container = image.closest('header, footer');
    const current = container?.querySelector('.mw-logo');
    if (current) current.replaceWith(local);
    else if (container?.matches('header')) container.querySelector('.mw-header-inner strong')?.replaceWith(local);
    else document.querySelector('.mw-footer-grid > div:first-child > strong')?.replaceWith(local);
  }, { once: true });
  local.src = new URL('movewise-logo.jpg', document.currentScript.src).href;
}
