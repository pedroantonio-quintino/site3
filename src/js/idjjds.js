const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const backBtn = document.getElementById('back-btn');
const mainContainer = document.getElementById('main-container');
const successContainer = document.getElementById('success-container');

// Função para criar corações flutuantes
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.top = `${Math.random() * 100}vh`;
    heart.style.width = `${Math.random() * 15 + 5}px`;
    heart.style.height = heart.style.width;
    heart.style.animationDuration = `${Math.random() * 3 + 2}s`;
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300); // Cria um coração a cada 300ms

// Aumenta o tamanho do botão "Sim" e diminui o "Não"
noBtn.addEventListener('click', () => {
    const currentYesSize = parseFloat(getComputedStyle(yesBtn).fontSize);
    const newYesSize = currentYesSize * 1.2; 
    yesBtn.style.fontSize = `${newYesSize}px`;

    const currentNoSize = parseFloat(getComputedStyle(noBtn).fontSize);
    const newNoSize = currentNoSize * 0.9;
    noBtn.style.fontSize = `${newNoSize}px`;
});
    
// Mostra a tela de sucesso quando o botão "Sim" é clicado
yesBtn.addEventListener('click', () => {
    mainContainer.classList.add('hidden');
    successContainer.classList.remove('hidden');
});

// Retorna para a tela inicial
backBtn.addEventListener('click', () => {
    successContainer.classList.add('hidden');
    mainContainer.classList.remove('hidden');

    // Reseta os tamanhos dos botões para o estado inicial
    yesBtn.style.fontSize = '0.9rem';
    noBtn.style.fontSize = '2rem';
});