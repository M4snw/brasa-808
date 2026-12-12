const form = document.getElementById('form-contato');
const sucesso = document.getElementById('sucesso');
function validar(campo, regra, msg) {
  const erro = campo.nextElementSibling;
  const ok = regra(campo.value.trim());
  campo.classList.toggle('invalido', !ok);
  erro.textContent = ok ? '' : msg;
  return ok;
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const a = validar(form.nome, v => v.length >= 3, 'Informe seu nome (mín. 3 letras).');
  const b = validar(form.email, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'E-mail inválido.');
  const c = validar(form.mensagem, v => v.length >= 10, 'Mensagem muito curta (mín. 10 caracteres).');
  if (a && b && c) {
    sucesso.hidden = false;
    form.reset();
  } else {
    sucesso.hidden = true;
  }
});