'use strict';
const logoUrl = new URL('image-removebg.png', document.currentScript.src).href;
for (const image of document.querySelectorAll('header .mw-logo, footer .mw-logo')) {
  image.src = logoUrl;
}
