// Constroi a tela e as informações geradas nela pegando as funcoes dos outros arquivos

// tamanho da tela
const MUNDO_V = 960, MUNDO_H = 540, CHAO_Y = 440;
let estado = 'titulo';
let tempo = 0;

// Construcao do canvas basico
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const dpr = window.devicePixelRatio || 1;
canvas.width  = MUNDO_V * dpr; // adapta o tamanho do canvas para a tela atual do usuario.
canvas.height = MUNDO_H * dpr;
canvas.style.width  = MUNDO_V + 'px';// faz o elementos visuais se adaptarem ao tamanho da tela
canvas.style.height = MUNDO_H + 'px';
ctx.scale(dpr, dpr); // Desenha em 960x540 mais bonito

// Cria o personagem inicialmente e armazena em uma constante
const player = criarJogador(20, CHAO_Y - 50);

const obstaculos1 = [
        criarObstaculo(250, CHAO_Y - 40, 40, 40, '#f5c518'),
        criarObstaculo(450, CHAO_Y - 60, 60, 60, '#2ea8ff'),
        criarObstaculo(650, CHAO_Y - 40, 50, 40, '#a43bff'),
        criarObstaculo(800, CHAO_Y - 15, 60, 15, '#e20101')
    ];

const obstaculos2 = [
        criarObstaculo(0, CHAO_Y - 100, 800, 20, '#a43bff'),
        criarObstaculo(200, CHAO_Y - 200, 800, 20, '#2ea8ff'),
        criarObstaculo(0, CHAO_Y - 300, 800, 20, '#f5c518'),
        criarObstaculo(780, CHAO_Y - 80, 20, 80, '#a43bff'),
        criarObstaculo(200, CHAO_Y - 180, 20, 80, '#2ea8ff'),
        criarObstaculo(780, CHAO_Y - 280, 20, 80, '#f5c518')
    ];

// Verifacar a cor atual da tela
const TEST_CORES = {
  Digit5: CORES.neutra,
  Digit4: CORES.vermelho, Digit1: CORES.amarelo,
  Digit2: CORES.azul,    Digit3: CORES.roxo,
};
window.addEventListener('keydown', (e) => {
  // Sai da tela inicial e entra no tutorial
  if (estado === 'titulo') {
    if (e.code === 'Enter') {
      estado = 'tutorial';
      corAtual = CORES.neutra;
    }
    return;
  }

  // Sai do tutorial e inicia a primeira fase
  if (estado === 'tutorial') {
    if (TEST_CORES[e.code]) corAtual = TEST_CORES[e.code];
    if (e.code === 'Enter') {
      estado = 'fase1';
    }
    return;
  }

  if (TEST_CORES[e.code]) corAtual = TEST_CORES[e.code];
});

function reiniciarJogador() {
    player.x = 20;
    player.y = CHAO_Y - 50;

    player.vx = 0;
    player.vy = 0;

    player.onGround = false;
    player.facing = 1;
}

function atualizar(dt) {
  atualizarJogador(player, dt);

  /*Dentro do for para repetir a verificacao de colisao duas vezes e criar
  todas as colisoes necessarias simultaneas*/
  for(let i = 0; i < 4; i++) {
    const obstaculo1 = verificarColisoesObstaculos(
          player,
          obstaculos1,
          corAtual.bg
      );
    const obstaculo2 = verificarColisoesObstaculos(
          player,
          obstaculos2,
          corAtual.bg
      );

      
    if (estado === 'tutorial') {
        if (obstaculo1) {

            if (obstaculo1.cor.toLowerCase() === '#e20101') {
                reiniciarJogador();
            } else {
                resolverColisao(player, obstaculo1);
            }

        }
    } else if (estado === 'fase1') {
        if (obstaculo2) {

            if (obstaculo2.cor.toLowerCase() === '#e20101') {
                reiniciarJogador();
            } else {
                resolverColisao(player, obstaculo2);
            }

        }
    }

  } 
}

//Desenha o cenario e o personagem
function desenhar() {
  ctx.fillStyle = corAtual.bg; // fundo muda com a cor
  ctx.fillRect(0, 0, MUNDO_V, MUNDO_H);

  ctx.fillStyle = '#000'; // chão: sempre preto
  ctx.fillRect(0, CHAO_Y, MUNDO_V, MUNDO_H - CHAO_Y);
  desenharJogador(ctx, player);
}

/*Looping do jogo - funcao para atualizar a tema frequentemente verificando 
o tempo entre cada uma das telas e fazendo o jogo se adaptar*/
let last = null; // cria a variavel para armazenar o tempo do quadro anterior, comeca com NULL para nenhuma imagem
function loop(now) {
  //verifica se é o inicio
  if (last === null) last = now;
  //Calcula o tempo entre uma tela e a outra
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  tempo += dt;
  
  //constroi a Imagem
if (estado === 'titulo') {
  desenharTelaPrincipal(ctx, tempo);
}
else if (estado === 'tutorial') {
  atualizar(dt);
  desenhar();
  desenharTelaTutorial(ctx);
}
else if (estado === 'fase1') {
  atualizar(dt);
  desenhar();
  desenharTelaPrimeiraFase(ctx);
}

  requestAnimationFrame(loop);
}
document.fonts.load('16px "Press Strat 2P"')
.catch(() => {})
.then(() => requestAnimationFrame(loop));