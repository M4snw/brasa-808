const botoes = document.querySelectorAll('.filtro');
const cards = document.querySelectorAll('.artist-card');
botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    botoes.forEach(b => b.classList.remove('active'));
    botao.classList.add('active');
    const filtro = botao.dataset.filtro;
    cards.forEach(card => {
      const mostrar = filtro === 'todos' || card.dataset.estilo === filtro;
      card.classList.toggle('oculto', !mostrar);
    });
  });
});