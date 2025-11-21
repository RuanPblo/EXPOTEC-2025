const grid = document.querySelector('.grid');
const timer = document.querySelector('.timer')

const imagens = [
    'barco',
    'caminhao',
    'carro',
    'carroToyota',
    'laboratorio',
    'motor',
    'trator',
    'tratorNeve'
];

const createElement = (tag, className) =>{
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

let primeiraCarta = '';
let segundaCarta = '';

const checarFimJogo = () => {
    const desativarCartas = document.querySelectorAll('.desativar-carta');

    if(desativarCartas.length == 16){
        setTimeout(() =>{
        alert(`Parabéns, você ganhou o jogo!!!!! Seu tempo foi: ${timer.innerHTML} Segundos` );
        }, 300)
        clearInterval(this.loop);
    }
}

const checarCartas = () => {
    const primeiraImagem = primeiraCarta.getAttribute('data-imagem')
    const segundaImagem = segundaCarta.getAttribute('data-imagem')

    if(primeiraImagem == segundaImagem){
        primeiraCarta.firstChild.classList.add('desativar-carta')
        segundaCarta.firstChild.classList.add('desativar-carta')

        primeiraCarta = '';
        segundaCarta = '';

        checarFimJogo();
    }
    else {
        setTimeout(() =>{
            primeiraCarta.classList.remove('revelar-carta')
            segundaCarta.classList.remove('revelar-carta')

            primeiraCarta = '';
            segundaCarta = '';
        },500);
    }
}

const revelarCarta = ({ target }) => {
    if(target.parentNode.className.includes('revelar-carta')){
        return;
    }

    if(primeiraCarta == '' ){
        target.parentNode.classList.add('revelar-carta')
        primeiraCarta = target.parentNode;
    }
    else if(segundaCarta == ''){
        target.parentNode.classList.add('revelar-carta');
        segundaCarta = target.parentNode;

        checarCartas();
    }
    
}

const createCarta = (imagem) => {
    const carta = createElement('div', 'card');
    const frente = createElement('div', 'face front');
    const tras = createElement('div', 'face back');

    frente.style.backgroundImage = `url('imagens/${imagem}.png')`;

    carta.appendChild(frente);
    carta.appendChild(tras);

    carta.addEventListener('click', revelarCarta)
    carta.setAttribute('data-imagem', imagem)

    return carta;
}
const carregarJogo = () => {
    const duplicarImagem = [ ...imagens, ...imagens ];

    const embaralarImagens = duplicarImagem.sort(() => Math.random() - 0.5);

    embaralarImagens.forEach((imagem) =>{
        const carta = createCarta(imagem);
        grid.appendChild(carta);
    });
}

const inicioTimer = () => {
    this.loop = setInterval(() => {
        const tempoAtual = +timer.innerHTML;
        timer.innerHTML = tempoAtual + 1
    }, 1000);
}

window.onload = () => {
    inicioTimer();
    carregarJogo();
}
