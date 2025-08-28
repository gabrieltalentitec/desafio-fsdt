(function () {
  const form = document.getElementById('groupForm');
  const submitBtn = document.getElementById('submitBtn');

  // Coleta os valores dos cinco campos de nome, ignorando vazios
  function collectNames() {
    const ids = ['name1', 'name2', 'name3', 'name4', 'name5'];
    return ids
      .map(id => document.getElementById(id).value.trim())
      .filter(v => v.length > 0);
  }

  // Limpa os campos sem recarregar a página
  function clearForm() {
    form.reset(); // como não há valores default, é suficiente
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const names = collectNames();
    const message = document.getElementById('message').value.trim();

    // Validação mínima conforme enunciado
    if (names.length === 0) {
      alert('Informe pelo menos um nome do grupo.');
      return;
    }
    if (!message) {
      alert('O campo "História do grupo" é obrigatório.');
      return;
    }

    const payload = { names, message };

    submitBtn.disabled = true;

    try {
      const res = await fetch('https://fsdt-contact.onrender.com/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        // tenta ler uma mensagem do backend, mas mantém fallback genérico
        let msg = 'Ocorreu um erro ao enviar. Tente novamente.';
        try {
          const data = await res.json();
          if (data && (data.message || data.error)) {
            msg = data.message || data.error;
          }
        } catch (_) {}
        throw new Error(msg);
      }

      alert('Enviado com sucesso!');
      clearForm();
    } catch (err) {
      console.error(err);
      alert(err.message || 'Ocorreu um erro ao enviar. Tente novamente.');
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
