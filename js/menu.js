const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
function alternar(aberto) {
  nav.classList.toggle('open', aberto);
  btn.setAttribute('aria-expanded', aberto);
}
btn.addEventListener('click', () => alternar(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => alternar(false)));