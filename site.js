const toggle = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
const mobile = matchMedia('(max-width: 760px)');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.hidden = !mobile.matches;
toggle.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({preventScroll: true});
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', () => {
  toggle.hidden = !mobile.matches;
  setMenu(false);
});
document.documentElement.classList.add('js');
