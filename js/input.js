//Arquivo focado na leitura dos estados da teclas para enviar pro jogo
const keys = {};

// teclas bloqueadas para o navegador não rolar a pagina
const BLOCKED = ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

// keydown = Verifica se a tecla foi pressionada
window.addEventListener('keydown', (e) => {
    if(BLOCKED.includes(e.code)) e.preventDefault(); // verifica se apertadas foram as bloqueadas.
    keys[e.code] = true;
});

// keyup =  Verifica se a tecla foi soltada
window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

// blur = verifica se o elemento perdeu o foco
window.addEventListener('blur', () => {
    for(const k in keys) keys[k] = false; // ignora qualquer aperto do teclado
});