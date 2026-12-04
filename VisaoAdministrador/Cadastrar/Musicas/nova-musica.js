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

  // Upload e arrastar/soltar do ficheiro de áudio
  const zonaAudio = document.getElementById('zona-upload-audio');
  const inputAudio = document.getElementById('input-audio');
  const nomeAudio = document.getElementById('nome-arquivo-audio');
  const detalhesAudio = document.getElementById('detalhes-arquivo-audio');

  const atualizarInfoAudio = (ficheiro) => {
    if (!ficheiro) return;
    const extensao = ficheiro.name.split('.').pop().toUpperCase();
    const tamanhoMB = (ficheiro.size / (1024 * 1024)).toFixed(2);
    nomeAudio.textContent = ficheiro.name;
    detalhesAudio.textContent = `${extensao} • ${tamanhoMB} MB | Ficheiro selecionado`;
  };

  if (inputAudio && zonaAudio) {
    inputAudio.addEventListener('change', (e) => {
      atualizarInfoAudio(e.target.files[0]);
    });

    zonaAudio.addEventListener('dragover', (e) => {
      e.preventDefault();
      zonaAudio.classList.add('arrastando');
    });

    zonaAudio.addEventListener('dragleave', () => {
      zonaAudio.classList.remove('arrastando');
    });

    zonaAudio.addEventListener('drop', (e) => {
      e.preventDefault();
      zonaAudio.classList.remove('arrastando');
      if (e.dataTransfer.files.length) {
        inputAudio.files = e.dataTransfer.files;
        atualizarInfoAudio(e.dataTransfer.files[0]);
      }
    });
  }

  // Upload e pré-visualização da capa do lançamento
  const inputCapa = document.getElementById('input-capa');
  const previewCapa = document.getElementById('preview-capa');
  const placeholderCapa = document.getElementById('placeholder-capa');

  if (inputCapa && previewCapa && placeholderCapa) {
    inputCapa.addEventListener('change', (e) => {
      const ficheiro = e.target.files[0];
      if (ficheiro) {
        previewCapa.src = URL.createObjectURL(ficheiro);
        previewCapa.classList.remove('oculto');
        placeholderCapa.classList.add('oculto');
      }
    });
  }

  // Atualização da descrição conforme o status inicial selecionado
  const selectStatus = document.getElementById('status-inicial');
  const textoStatus = document.getElementById('texto-status-publicacao');

  if (selectStatus && textoStatus) {
    selectStatus.addEventListener('change', () => {
      textoStatus.textContent =
        selectStatus.value === 'ativa'
          ? 'A faixa ficará visível imediatamente no catálogo do MusicHub.'
          : 'Ative a faixa quando ela estiver pronta para ouvir.';
    });
  }

  // Envio do formulário de cadastro
  const formNovaMusica = document.getElementById('form-nova-musica');
  if (formNovaMusica) {
    formNovaMusica.addEventListener('submit', (e) => {
      e.preventDefault();
      const titulo = document.getElementById('titulo-faixa').value.trim();
      alert(`Música "${titulo}" cadastrada com sucesso!`);
      window.location.href = 'admin-musicas.html';
    });
  }
});