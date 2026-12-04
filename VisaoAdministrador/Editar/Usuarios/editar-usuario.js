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

  // Envio do formulário de edição
  const formEditar = document.getElementById('form-editar-usuario');
  if (formEditar) {
    formEditar.addEventListener('submit', (evento) => {
      evento.preventDefault();
      alert('Alterações salvas com sucesso!');
    });
  }

  // Botão de redefinição de senha
  const btnRedefinir = document.getElementById('btn-redefinir-senha');
  if (btnRedefinir) {
    btnRedefinir.addEventListener('click', () => {
      alert('Link de redefinição de senha enviado para o e-mail do usuário.');
    });
  }

  // Botão de excluir usuário
  const btnExcluir = document.getElementById('btn-excluir-usuario');
  if (btnExcluir) {
    btnExcluir.addEventListener('click', () => {
      const confirmar = confirm('Tem certeza que deseja excluir este usuário permanentemente?');
      if (confirmar) {
        window.location.href = 'admin-usuarios.html';
      }
    });
  }
});
