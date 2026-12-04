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

  // Contador dinâmico de caracteres da biografia
  const campoBiografia = document.getElementById('biografia-artista');
  const contadorBiografia = document.getElementById('contador-biografia');

  const atualizarContador = () => {
    if (!campoBiografia || !contadorBiografia) return;
    const total = campoBiografia.value.length;
    contadorBiografia.textContent = `${total} / 1.000 caracteres`;
  };

  if (campoBiografia) {
    atualizarContador();
    campoBiografia.addEventListener('input', atualizarContador);
  }

  // Pré-visualização ao alterar a foto do artista
  const btnAlterarFoto = document.getElementById('btn-alterar-foto');
  const inputFoto = document.getElementById('input-foto-artista');
  const previewFoto = document.getElementById('preview-foto-artista');

  if (btnAlterarFoto && inputFoto && previewFoto) {
    btnAlterarFoto.addEventListener('click', () => inputFoto.click());

    inputFoto.addEventListener('change', (e) => {
      const ficheiro = e.target.files[0];
      if (ficheiro) {
        previewFoto.src = URL.createObjectURL(ficheiro);
      }
    });
  }

  // Envio do formulário
  const formArtista = document.getElementById('form-editar-artista');
  if (formArtista) {
    formArtista.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Alterações do artista guardadas com sucesso!');
    });
  }
});
