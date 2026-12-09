'use strict';
(() => {
  const style = document.createElement('style');
  style.textContent = `
    main > .ticket-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin: 24px 0; }
    .ticket-heading > h1 { margin: 0; }
    .ticket-heading > .ticket-back { margin: 0 0 0 auto; }
    main > .ticket-forward { justify-content: flex-end; }
  `;
  document.head.append(style);
  function moveBack() {
    const title = document.querySelector('#main > h1');
    const actions = document.querySelector('#main > .actions');
    const back = actions?.querySelector(':scope > span');
    if (!title || !back?.firstElementChild) return;
    const focused = document.activeElement === title;
    const heading = document.createElement('div');
    const backActions = document.createElement('div');
    heading.className = 'ticket-heading';
    backActions.className = 'actions ticket-back';
    title.before(heading);
    backActions.append(back);
    heading.append(title, backActions);
    actions.classList.add('ticket-forward');
    if (focused) title.focus({ preventScroll: true });
  }
  moveBack();
  addEventListener('pageshow', event => { if (event.persisted) moveBack(); });
})();
