
/* Arquivo responsavel pela criacao, desenho e colisao dos obstaculos */

// Cria um obstaculo recebendo sua posicao, tamanho e cor
function criarObstaculo(x, y, w, h, cor) {
    return {
        x,
        y,
        w,
        h,
        cor
    };
}

// Desenha o obstaculo na tela
function desenharObstaculo(ctx, o) {
    ctx.fillStyle = o.cor;
    ctx.fillRect(o.x, o.y, o.w, o.h);
}

// Verifica se existe colisao entre o jogador e um obstaculo
function verificarColisao(p, o) {
    return (
        p.x < o.x + o.w &&
        p.x + p.w > o.x &&
        p.y < o.y + o.h &&
        p.y + p.h > o.y
    );
}

// Verifica as colisoes com todos os obstaculos
function verificarColisoesObstaculos(p, obstaculos, corFundo) {

    for (const o of obstaculos) {

        // Se o obstaculo tiver a mesma cor do fundo, ignora a colisao
        if (o.cor.toLowerCase() === corFundo.toLowerCase()) {
            continue;
        }

        // Se houver colisao, retorna o obstaculo encontrado
        if (verificarColisao(p, o)) {
            return o;
        }
    }

    // Se nao houver colisao, retorna null
    return null;
}

// Impede o jogador de atravessar o obstaculo
function resolverColisao(p, o) {

    // Distancias de sobreposicao entre os retangulos
    const esquerda = (p.x + p.w) - o.x;
    const direita = (o.x + o.w) - p.x;
    const cima = (p.y + p.h) - o.y;
    const baixo = (o.y + o.h) - p.y;

    // Descobre qual lado possui a menor sobreposicao
    const menor = Math.min(esquerda, direita, cima, baixo);

    if (menor === esquerda) {
        p.x = o.x - p.w;
    } 
    else if (menor === direita) {
        p.x = o.x + o.w;
    } 
    else if (menor === cima) {
        p.y = o.y - p.h;
        p.vy = 0;
        p.onGround = true;
    } 
    else {
        p.y = o.y + o.h;
        p.vy = 0;
    }
}
