// Menu mobile
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
  }));
}

// Respecte le réglage système « réduire les animations » : les démos ne tournent
// pas toutes seules, le visiteur les lance lui-même.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(v => {
    v.removeAttribute('autoplay');
    v.setAttribute('controls', '');
    v.pause();
  });
}
