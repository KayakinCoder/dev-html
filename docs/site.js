// Contents button for long pages. Any page with a <nav class="toc"> gets a "TOC" button in the bottom-right corner,
// above the "Top" link. It opens a dialog holding a copy of the page's contents, with the section being read highlighted.
// Load with <script src="../site.js" defer></script>. No dependencies; works from file://.
(function () {
  const toc = document.querySelector('nav.toc');
  if (!toc || !window.HTMLDialogElement) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'toc-btn';
  button.textContent = 'TOC';
  button.setAttribute('aria-label', 'Open table of contents');

  const dialog = document.createElement('dialog');
  dialog.className = 'toc-modal';
  dialog.setAttribute('aria-label', 'Table of contents');
  const head = document.createElement('div');
  head.className = 'toc-modal-head';
  const title = document.createElement('span');
  title.className = 'label';
  title.textContent = 'On This Page';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn';
  close.textContent = 'Close';
  head.append(title, close);
  const list = toc.querySelector('ul').cloneNode(true);
  dialog.append(head, list);
  document.body.append(button, dialog);

  const links = [...list.querySelectorAll('a[href^="#"]')];
  const targets = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));

  // The section being read is the last heading that has scrolled past a line a little below the top of the window.
  function markCurrent() {
    let current = -1;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= 140) current = i; });
    links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    return links[current];
  }

  button.addEventListener('click', () => {
    dialog.showModal();
    const current = markCurrent();
    if (current) current.scrollIntoView({ block: 'center' });
  });
  close.addEventListener('click', () => dialog.close());
  // A click on the backdrop lands on the dialog element itself; a click inside lands on a child.
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  links.forEach(a => a.addEventListener('click', () => dialog.close()));
})();

// Page bar menu: closes on a click outside it or Escape. The menu is a plain <details>, so it opens without this.
(function () {
  const menu = document.querySelector('.bar details');
  if (!menu) return;
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
