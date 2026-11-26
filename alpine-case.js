const menu = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#nav');
if (menu && navigation) {
  document.documentElement.classList.add('js');
  menu.hidden = false;
  const toggle = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => toggle(menu.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggle(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 580px)').addEventListener('change', () => toggle(false));
}
