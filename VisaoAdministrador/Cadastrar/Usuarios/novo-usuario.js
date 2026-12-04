document.addEventListener('DOMContentLoaded', () => {
  // Controle do menu lateral retrátil
  const botaoToggle = document.getElementById('toggle-aside');
  const estadoSalvo = localStorage.getItem('musichub_admin_aside_fechado');

  if (estadoSalvo === 'true') {
    document.body.classList.add('aside-fechado');
  }

  if (botaoToggle) {
    botaoToggle.addEventListener('click', () => {
      const fechado = document.body.classList.toggle('aside-fechado');
      localStorage.setItem('musichub_admin_aside_fechado', fechado);
    });
  }

  // Envio do formulário de cadastro de novo usuário
  const formNovoUsuario = document.getElementById('form-novo-usuario');
  if (formNovoUsuario) {
    formNovoUsuario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const nome = document.getElementById('nome-completo').value.trim();
      const email = document.getElementById('email-usuario').value.trim();

      alert(`Usuário "${nome}" cadastrado com sucesso! Convite enviado para ${email}.`);
      window.location.href = 'admin-usuarios.html';
    });
  }
});