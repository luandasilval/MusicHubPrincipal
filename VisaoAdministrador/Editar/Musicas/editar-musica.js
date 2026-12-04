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

  // Substituição e arrastar/soltar do ficheiro de áudio
  const zonaAudio = document.getElementById('zona-upload-audio');
  const inputAudio = document.getElementById('input-audio');
  const nomeAudio = document.getElementById('nome-arquivo-audio');
  const detalhesAudio = document.getElementById('detalhes-arquivo-audio');

  const atualizarInfoAudio = (ficheiro) => {
    if (!ficheiro) return;
    const extensao = ficheiro.name.split('.').pop().toUpperCase();
    const tamanhoMB = (ficheiro.size / (1024 * 1024)).toFixed(2);
    nomeAudio.textContent = ficheiro.name;
    detalhesAudio.textContent = `${extensao} • ${tamanhoMB} MB | Ficheiro pronto para envio`;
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

  // Pré-visualização ao alterar a capa do lançamento
  const btnAlterarCapa = document.getElementById('btn-alterar-capa');
  const inputCapa = document.getElementById('input-capa');
  const previewCapa = document.getElementById('preview-capa');

  if (btnAlterarCapa && inputCapa && previewCapa) {
    btnAlterarCapa.addEventListener('click', () => inputCapa.click());

    inputCapa.addEventListener('change', (e) => {
      const ficheiro = e.target.files[0];
      if (ficheiro) {
        previewCapa.src = URL.createObjectURL(ficheiro);
      }
    });
  }

  // Atualização da mensagem de estado da publicação
  const selectStatus = document.getElementById('status-musica');
  const textoStatus = document.getElementById('texto-status-publicacao');

  if (selectStatus && textoStatus) {
    selectStatus.addEventListener('change', () => {
      textoStatus.textContent =
        selectStatus.value === 'ativa'
          ? 'Esta faixa está disponível no catálogo do MusicHub.'
          : 'Esta faixa está oculta e indisponível para os ouvintes.';
    });
  }

  // Envio do formulário
  const formMusica = document.getElementById('form-editar-musica');
  if (formMusica) {
    formMusica.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Alterações da música salvas com sucesso!');
    });
  }
});
