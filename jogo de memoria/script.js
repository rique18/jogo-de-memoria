// 1. Lista de marcas (cada uma aparece duas vezes para formar os pares)
const marcas = [
    'porsche', 'porsche',
    'ferrari', 'ferrari',
    'bmw', 'bmw',
    'toyota', 'toyota'
];

// Links das imagens dos logos (frente da carta)
const imagensLogos = {
    porsche: 'image/porsche.webp',
    ferrari: 'image/ferrari.webp',
    bmw: 'image/bmw.webp',
    toyota: 'image/toyota.webp'
};

// Imagem padrão para o verso da carta
const imagemVerso = 'image/fundo.webp';

// 2. Selecionando os elementos do HTML
const tabuleiro = document.querySelector('.tabuleiro');
const textoMovimentos = document.getElementById('movimentos');

// Variáveis de controle do jogo
let primeiraCarta = null;
let segundaCarta = null;
let travarTabuleiro = false;
let movimentos = 0;

// 3. Função para embaralhar as cartas
function embaralhar(array) {
    return array.sort(() => Math.random() - 0.5);
}

// 4. Função para criar as cartas na tela
function criarTabuleiro() {
    // Limpa o tabuleiro e embaralha a lista
    tabuleiro.innerHTML = '';
    const marcasEmbaralhadas = embaralhar([...marcas]);

    // Cria o HTML de cada carta dinamicamente
    marcasEmbaralhadas.forEach(marca => {
        const carta = document.createElement('div');
        carta.classList.add('carta');
        carta.dataset.marca = marca; // Define o data-marca

        carta.innerHTML = `
            <img class="face-frente" src="${imagensLogos[marca]}" alt="${marca}">
            <img class="face-verso" src="${imagemVerso}" alt="Verso">
        `;

        // Adiciona o evento de clique em cada carta criada
        carta.addEventListener('click', virarCarta);
        tabuleiro.appendChild(carta);
    });
}

// 5. Função que roda toda vez que uma carta é clicada
function virarCarta() {
    console.log("selecionada")
    if (travarTabuleiro) return; // Impede cliques enquanto o jogo checa um par
    if (this === primeiraCarta) return; // Impede clicar duas vezes na mesma carta

    this.classList.add('virada'); // Adiciona a classe CSS que faz girar

    if (!primeiraCarta) {
        // É a primeira carta clicada
        primeiraCarta = this;
        return;
    }

    // Se chegou aqui, é a segunda carta clicada
    segundaCarta = this;
    atualizarMovimentos();
    checarPar();
}

// 6. Função que checa se as duas cartas são iguais
function checarPar() {
    let eIgual = primeiraCarta.dataset.marca === segundaCarta.dataset.marca;

    if (eIgual) {
        desabilitarCartas();
    } else {
        desvirarCartas();
    }
}

// Se forem iguais, remove o evento de clique delas para que fiquem viradas
function desabilitarCartas() {
    primeiraCarta.removeEventListener('click', virarCarta);
    segundaCarta.removeEventListener('click', virarCarta);
    resetarTurno();
}

// Se forem diferentes, espera 1 segundo e desvira as duas
function desvirarCartas() {
    travarTabuleiro = true;

    setTimeout(() => {
        primeiraCarta.classList.remove('virada');
        segundaCarta.classList.remove('virada');
        resetarTurno();
    }, 1000); // 1000 milissegundos = 1 segundo
}

// Limpa as variáveis para a próxima tentativa do jogador
function resetarTurno() {
    [primeiraCarta, segundaCarta] = [null, null];
    travarTabuleiro = false;
}

// Atualiza o contador de movimentos na tela
function atualizarMovimentos() {
    movimentos++;
    textoMovimentos.innerText = movimentos;
}

// Inicializa o jogo assim que a página carrega
criarTabuleiro();

// 7. Função para reiniciar o jogo completamente
function reiniciarJogo() {
    // Zera as variáveis de controle
    primeiraCarta = null;
    segundaCarta = null;
    travarTabuleiro = false;
    
    // Zera o contador de movimentos no código e na tela
    movimentos <= 1;
    if (textoMovimentos) {
        textoMovimentos.innerText = '0';
    }
    
    // Recria o tabuleiro do zero (isso vai embaralhar tudo de novo!)
    criarTabuleiro();
}

// Vincula a função ao clique do botão de reiniciar do seu HTML
if (btnReiniciar) {
    btnReiniciar.addEventListener('click', reiniciarJogo);
}