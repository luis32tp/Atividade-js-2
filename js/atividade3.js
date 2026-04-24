const botao = document.getElementById('adicionar');
const input = document.getElementById('dinamica');
const lista = document.getElementById('lista');

botao.addEventListener('click', function () {
    if (input.value.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = input.value;
        lista.appendChild(li);
        input.value = '';
    }
});