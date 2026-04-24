const botaoAdicionar = document.getElementById('adicionar');
const inputTarefa = document.getElementById('tarefa');
const lista = document.getElementById('lista');

botaoAdicionar.addEventListener('click', function () {
    const texto = inputTarefa.value.trim();
    if (texto !== '') {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = texto;

        const botaoRemover = document.createElement('button');
        botaoRemover.textContent = 'Remover';
        botaoRemover.addEventListener('click', function () {
            lista.removeChild(li);
        });

        const botaoConcluir = document.createElement('button');
        botaoConcluir.textContent = 'Marcar como concluído';
        botaoConcluir.addEventListener('click', function () {
            if (span.style.textDecoration === 'line-through') {
                span.style.textDecoration = 'none';
            } else {
                span.style.textDecoration = 'line-through';
            }
        });

        li.appendChild(span);
        li.appendChild(botaoConcluir);
        li.appendChild(botaoRemover);
        lista.appendChild(li);

        inputTarefa.value = '';
    }
});