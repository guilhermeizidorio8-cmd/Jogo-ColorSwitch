/* Arquivo focado na criacao e atualizacao do jogador, definindo as propriedades
basicas do personagem principal e suas interações*/

// constantes para calculos do jogo
const MOVE_VELOCIDADE = 260;
const JUMP_VELOCIDADE = -620; // O y cresce para baixo, por isso tem que ser nagativo para subir.
const GRAVIDADE = 1800; // Positivo para puxar para baixo

//Funcao que cria o player em uma coordenada x e y passada para a funcao, 
// retornando as informacoes de como desenha-lo
function criarJogador(x,y){
    return { x, y, w: 32, h: 48, vx: 0, vy: 0, onGround: false, facing: 1 };
}

//Funcao para atualizar o personagem conforme as intecaçoes dele com o cenario (andar, pular, etc), 
// recebendo como parametro o personagem criado e o delta time
function atualizarJogador(p, dt) {
    // Andar na Horizontal
    const esquerda = keys['KeyA'] || keys['ArrowLeft'];
    const direita = keys['KeyD'] || keys['ArrowRight'];
    p.vx = 0; // p = personagem, vx = velocidade no eixo X
    if(esquerda) {p.vx = -MOVE_VELOCIDADE; p.facing = -1}
    if(direita) {p.vx = MOVE_VELOCIDADE; p.facing = 1}

    //Pular
    if ((keys['Space'] || keys['KeyW'] || keys['ArrowUp']) && p.onGround) {
        p.vy = JUMP_VELOCIDADE;
        p.onGround = false;
    }

    //Simula efeito de gravidade
    p.vy += GRAVIDADE * dt;
    p.x  += p.vx * dt;
    p.y  += p.vy * dt;

    //Verifica se o personageme está no chão e alinha o personagem no chao se necessario
    if(p.y + p.h >= CHAO_Y) {
        p.y = CHAO_Y - p.h;
        p.vy = 0;
        p.onGround = true;
    } else{
         p.onGround = false;
    }

    p.x = Math.max(0, Math.min(MUNDO_V -p.w, p.x));

}

//Atualiza o desenho do personagem na tela
function desenharJogador(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);          

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, p.w, p.h);

  ctx.fillStyle = '#fff';
  const shift = p.facing * 4;
  for (const ex of [10, 22]) {
    ctx.beginPath();
    ctx.arc(ex + shift, 14, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Pontos iniciais por fase (as fases que nao estao aqui usam o padrao)
const SPAWNS = { fase4: { x: 20, y: 312 } };

function reiniciarJogador() {
    const s = SPAWNS[estado] || { x: 20, y: CHAO_Y - 50 };
    player.x = s.x;
    player.y = s.y;

    player.vx = 0;
    player.vy = 0;

    player.onGround = false;
    player.facing = 1;
}