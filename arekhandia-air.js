(() => {
  const menu = document.querySelector('.a-menu');
  const nav = document.querySelector('.a-nav');
  if (!menu || !nav) return;
  document.documentElement.classList.add('a-js');
  menu.hidden = false;
  function setOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false); menu.focus();
    }
  });
  window.matchMedia('(max-width: 42rem)').addEventListener('change', () => setOpen(false));
})();
