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

const obstaculosT = [
    criarObstaculo(250, CHAO_Y - 40, 40, 40, '#f5c518'),
    criarObstaculo(450, CHAO_Y - 60, 60, 60, '#2ea8ff'),
    criarObstaculo(650, CHAO_Y - 40, 50, 40, '#a43bff'),
    criarObstaculo(800, CHAO_Y - 15, 60, 15, '#e20101')
];

const obstaculos1 = [
    criarObstaculo(0, CHAO_Y - 100, 800, 20, '#a43bff'),
    criarObstaculo(200, CHAO_Y - 200, 800, 20, '#2ea8ff'),
    criarObstaculo(0, CHAO_Y - 300, 800, 20, '#f5c518'),
    criarObstaculo(780, CHAO_Y - 80, 20, 80, '#a43bff'),
    criarObstaculo(200, CHAO_Y - 180, 20, 80, '#2ea8ff'),
    criarObstaculo(780, CHAO_Y - 280, 20, 80, '#f5c518')
];

const obstaculos2 = [
    // Plataformas em sequência ascendente
    criarObstaculo(120, 380, 110, 14, '#333333'),
    criarObstaculo(270, 325, 110, 14, '#333333'),
    criarObstaculo(420, 270, 110, 14, '#333333'),
    criarObstaculo(570, 215, 110, 14, '#333333'),
    criarObstaculo(720, 160, 110, 14, '#333333'),

    // Barreiras coloridas
    criarObstaculo(240, 270, 18, 90, '#a43bff'),
    criarObstaculo(390, 215, 18, 90, '#2ea8ff'),
    criarObstaculo(540, 160, 18, 90, '#f5c518'),
    criarObstaculo(690, 105, 18,90, '#e20101')
];

// Obstáculos da fase 3
const obstaculos3 = [
    // Paredes
    criarObstaculo(180, 0, 18, CHAO_Y, '#a43bff'),
    criarObstaculo(370, 0, 18, CHAO_Y, '#2ea8ff'),
    criarObstaculo(560, 0, 18, CHAO_Y, '#f5c518'),
    criarObstaculo(750, 0, 18, CHAO_Y, '#e20101'),

    // Plataformas
    criarObstaculo(70, 380, 85, 14, '#A43BFF'),
    criarObstaculo(260, 325, 85, 14, '#f5c518'),
    criarObstaculo(450, 270, 85, 14, '#a43bff'),
    criarObstaculo(640, 215, 85, 14, '#e20101'),
    criarObstaculo(640, 229, 85, 0.5, '#333'),
    criarObstaculo(810, 160, 110, 14, '#333'),
    criarObstaculo(840, 40, 15, 120, '#2ea8ff')
];

const obstaculos4 = [
    // Vermelho no chao inteiro
    criarObstaculo(0, CHAO_Y - 15, 960, 15, '#e20101'),

    // Trecho 1
    criarObstaculo(0, 360, 110, 14, '#333333'),
    criarObstaculo(190, 230, 16, 195, '#f5c518'),

    // Trecho 2
    criarObstaculo(260, 360, 110, 14, '#333333'),
    criarObstaculo(450, 320, 50, 100, '#f5c518'),
    criarObstaculo(600, 180, 16, 230, '#a43bff'),
    criarObstaculo(690, 360, 110, 14, '#a43bff'),

    // Trecho 3
    criarObstaculo(820, 360, 140, 14, '#333333'),
    criarObstaculo(820, 190, 16, 150, '#2ea8ff')
];

// Bandeiras de chegada
const bandeira1 = criarBandeira(50, 92);
const bandeira2 = criarBandeira(880, 112);
const bandeira3 = criarBandeira(900, 112);
const bandeira4 = criarBandeira(900, 312);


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
      reiniciarJogador();
    }
    return;
  }

  if (TEST_CORES[e.code]) corAtual = TEST_CORES[e.code];
});

function atualizar(dt) {

    atualizarJogador(player, dt);

    // Verifica as colisoes dos obstaculos
    for (let i = 0; i < 4; i++) {

        let obstaculo = null;

        if (estado === 'tutorial') {
            obstaculo = verificarColisoesObstaculos(
                player,
                obstaculosT,
                corAtual.bg
            );
        }

        else if (estado === 'fase1') {
            obstaculo = verificarColisoesObstaculos(
                player,
                obstaculos1,
                corAtual.bg
            );
        }

        else if (estado === 'fase2') {
            obstaculo = verificarColisoesObstaculos(
                player,
                obstaculos2,
                corAtual.bg
            );
        }

        else if (estado === 'fase3') {
             obstaculo = verificarColisoesObstaculos(
              player, 
              obstaculos3, 
              corAtual.bg);
        }
        else if (estado === 'fase4') {
             obstaculo = verificarColisoesObstaculos(
              player, 
              obstaculos4, 
              corAtual.bg);
        }

        if (obstaculo) {
            // Obstaculo vermelho reinicia o jogador
            if (obstaculo.cor.toLowerCase() === '#e20101') {
                reiniciarJogador();
                break;
            } else {
                resolverColisao(player, obstaculo);
            }
        }
    }

    // Verifica se o jogador chegou nas bandeiras
    if (estado === 'fase1' &&
        verificarColisaoBandeira(player, bandeira1)
    ) {
        estado = 'fase2';
        reiniciarJogador();
        corAtual = CORES.neutra;
        return;
    }

    if (
        estado === 'fase2' &&
        verificarColisaoBandeira(player, bandeira2)
    ) {
        estado = 'fase3';
        reiniciarJogador();
        corAtual = CORES.neutra;
        return;
    }

    if (estado === 'fase3' && 
      verificarColisaoBandeira(player, bandeira3)
    ) {
        estado = 'fase4';
        reiniciarJogador();
        corAtual = CORES.neutra;
        return;
    } 

    if (estado === 'fase4' && 
      verificarColisaoBandeira(player, bandeira4)
    ) {
    estado = 'vitoria';
    reiniciarJogador();
    return;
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
else if (estado === 'fase2') {
    atualizar(dt);
    desenhar();
    desenharTelaSegundaFase(ctx);
}

else if (estado === 'fase3') {
    atualizar(dt);
    desenhar();
    desenharTelaTerceiraFase(ctx);
}
else if (estado === 'fase4') {
    atualizar(dt);
    desenhar();
    desenharTelaQuartaFase(ctx);
}

else if (estado === 'vitoria') {
    desenhar();
    desenharTelaVitoria(ctx);
}

  requestAnimationFrame(loop);
}
document.fonts.load('16px "Press Strat 2P"')
.catch(() => {})
.then(() => requestAnimationFrame(loop));