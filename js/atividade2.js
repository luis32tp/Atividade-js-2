
const paragrafo = document.getElementById('paragrafo');
const botaoCor = document.getElementById('botao');
const botaoFundo = document.getElementById('fundo');
const botaoAlternar = document.getElementById('alterar')
botaoCor.addEventListener('click', function () {
    if (paragrafo.style.color === 'red') {
        paragrafo.style.color = 'black';
    } else {
        paragrafo.style.color = 'red';
    }
});

botaoFundo.addEventListener('click', function () {
    if (document.body.style.backgroundColor === 'blue') {
        document.body.style.backgroundColor = 'white';
    } else {
        document.body.style.backgroundColor = 'blue';
    }
});

let modoEscuro = false;
botaoAlternar.addEventListener('click', function () {
    if (modoEscuro) {
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        paragrafo.style.color = 'black';
    } else {
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
        paragrafo.style.color = 'white';
    }
    modoEscuro = !modoEscuro;
});