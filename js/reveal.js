const itens = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visivel');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
itens.forEach(i => obs.observe(i));