// Tom's Jazz School - comportamento dos formulários (sem back-end)

// Pré-seleciona o curso quando a página vem de um link como inscricao.html?curso=piano
const params = new URLSearchParams(window.location.search);
const cursoSelect = document.getElementById('curso');
if (cursoSelect && params.get('curso')) {
    cursoSelect.value = params.get('curso');
}

// Mostra uma mensagem de confirmação ao enviar
document.querySelectorAll('form.form').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const msg = form.querySelector('.form-success');
        if (msg) {
            msg.textContent = form.dataset.success || 'Enviado com sucesso!';
            msg.hidden = false;
        }
        form.reset();
        if (cursoSelect && params.get('curso')) cursoSelect.value = params.get('curso');
    });
});
