const menuToggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('primary-menu');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target)) closeMenu();
});

document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== menuToggle) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 800px)').addEventListener('change', closeMenu);
