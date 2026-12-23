const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-collapsed', !open);
}

setMenuOpen(false);
menu.hidden = false;

menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') === 'false');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.offsetWidth > 0 && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});
