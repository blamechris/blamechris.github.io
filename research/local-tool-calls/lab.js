// Anchor navigation remains an ordinary document when scripting is unavailable.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const small = matchMedia('(max-width: 680px)');
  const menu = byId('menu');
  const links = byId('site-links');
  function setMenu(open) {
    menu.hidden = !small.matches;
    links.hidden = small.matches && !open;
    menu.setAttribute('aria-expanded', String(small.matches && open));
  }
  menu.addEventListener('click', () => setMenu(links.hidden));
  small.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && small.matches && !links.hidden && !byId('offsite').open) {
      setMenu(false);
      menu.focus();
    }
  });
  setMenu(false);

  if (location.protocol === 'file:') {
    const dialog = byId('offsite');
    document.querySelectorAll('a[href^="/"]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        dialog.querySelector('code').textContent = link.getAttribute('href');
        dialog.showModal();
      });
    });
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
  }

  const compact = matchMedia('(max-width: 930px)');
  for (const button of document.querySelectorAll('.outline')) {
    const index = byId(button.getAttribute('aria-controls'));
    function setIndex(open) {
      button.hidden = !compact.matches;
      index.hidden = compact.matches && !open;
      button.setAttribute('aria-expanded',String(open));
    }
    button.addEventListener('click', () => setIndex(index.hidden));
    compact.addEventListener('change', () => setIndex(false));
    setIndex(false);
  }

  const views = [...document.querySelectorAll('.view')];
  const sections = [...document.querySelectorAll('.sections a')];
  const routes = new Map([...document.querySelectorAll('a[href^="#"]')]
    .map(link => [link.hash, byId(link.hash.slice(1))]));
  for (const element of document.querySelectorAll('main [id]')) {
    routes.set('#' + element.id, element);
  }
  let current = byId('reviews');
  function render(initial = false) {
    const target = routes.get(location.hash);
    const next = target?.closest('.view');
    if (next) current = next;
    else if (!target) current = byId('reviews');
    views.forEach(view => { view.hidden = view !== current; });
    for (const link of sections) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    if (initial && !target) return;
    const atRoot = target === current;
    const focus = target || byId('top');
    const disclosure = focus.closest('details');
    if (disclosure) disclosure.open = true;
    const node = focus.matches('details') ? focus.querySelector('summary') : focus;
    if (!node.matches('summary')) node.tabIndex = -1;
    node.focus({preventScroll:true});
    if (atRoot) {
      if (byId('content').getBoundingClientRect().top < 0 || small.matches) byId('content').scrollIntoView();
      else window.scrollTo(0,0);
    } else focus.scrollIntoView();
  }
  render(true);
  document.addEventListener('click',event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !routes.has(link.hash) || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,'',link.hash);
    render();
  });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('popstate', () => render());

  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = [...document.querySelectorAll('details:not([open])')];
    closed.forEach(el => {el.open = true;});
  });
  window.addEventListener('afterprint', () => {
    closed.forEach(el => {el.open = false;});
    closed = [];
  });
})();

(() => {
 const choose=document.querySelector('#choose-review');
 const panels=[...document.querySelectorAll('.rv-panel')];
 const buttons=[...choose.querySelectorAll('button')];
 const show=selected=>{
   buttons.forEach(button=>button.setAttribute('aria-pressed',String(button===selected)));
   panels.forEach(panel=>panel.hidden=panel.id!==selected.getAttribute('aria-controls'));
 };
 buttons.forEach(button=>button.addEventListener('click',()=>show(button)));
 choose.hidden=false;
 show(buttons[0]);
})();
