const inputTarefa = document.getElementById('tarefa');
const botaoAdicionar = document.getElementById('adicionar');
const listaTarefas = document.getElementById('lista-tarefas');

botaoAdicionar.addEventListener('click', adicionarTarefa);

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();
    if (texto === '') return;

    // Criar elementos
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', function () {
        span.classList.toggle('completed');
    });

    const span = document.createElement('span');
    span.textContent = texto;

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'Remover';
    botaoRemover.addEventListener('click', function () {
        listaTarefas.removeChild(li);
    });

    // Anexar elementos
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(botaoRemover);
    listaTarefas.appendChild(li);

    // Limpar input
    inputTarefa.value = '';
    inputTarefa.focus();
}