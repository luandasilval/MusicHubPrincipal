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

  // Pré-visualização ao adicionar foto do artista
  const inputFoto = document.getElementById('input-foto-artista');
  const previewFoto = document.getElementById('preview-foto-artista');
  const placeholderFoto = document.getElementById('placeholder-foto');

  if (inputFoto && previewFoto && placeholderFoto) {
    inputFoto.addEventListener('change', (e) => {
      const ficheiro = e.target.files[0];
      if (ficheiro) {
        previewFoto.src = URL.createObjectURL(ficheiro);
        previewFoto.classList.remove('oculto');
        placeholderFoto.classList.add('oculto');
      }
    });
  }

  // Envio do formulário de cadastro
  const formNovoArtista = document.getElementById('form-novo-artista');
  if (formNovoArtista) {
    formNovoArtista.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome-artistico').value.trim();
      alert(`Artista "${nome}" registado com sucesso!`);
      window.location.href = 'admin-artistas.html';
    });
  }
});
