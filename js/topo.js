const topo = document.getElementById('topo');
window.addEventListener('scroll', () => {
  topo.classList.toggle('mostrar', window.scrollY > 400);
});
topo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));