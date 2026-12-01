
/* Arquivo responsavel pela criacao, desenho
e colisao das bandeiras das fases */

// Cria uma bandeira recebendo sua posicao
function criarBandeira(x, y) {
    return {
        x,
        y,
        mastroW: 5,
        altura: 48,
        largura: 34,
        alturaTriangulo: 24
    };
}


// Desenha a bandeira no canvas
function desenharBandeira(ctx, b) {
    ctx.save();

    // Desenha o mastro
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(b.x, b.y, b.mastroW, b.altura);

    ctx.strokeStyle = '#222';
    ctx.strokeRect(b.x, b.y, b.mastroW, b.altura);

    // Desenha o triangulo branco
    ctx.beginPath();
    ctx.moveTo(b.x + b.mastroW, b.y);
    ctx.lineTo(b.x + b.mastroW + b.largura,
               b.y + b.alturaTriangulo / 2);
    ctx.lineTo(b.x + b.mastroW,
               b.y + b.alturaTriangulo);
    ctx.closePath();

    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.strokeStyle = '#222';
    ctx.stroke();

    ctx.restore();
}


// Verifica colisao entre o jogador e o triangulo da bandeira
function verificarColisaoBandeira(p, b) {

    const triangulo = [
        { x: b.x + b.mastroW, y: b.y },
        { x: b.x + b.mastroW + b.largura,
          y: b.y + b.alturaTriangulo / 2 },
        { x: b.x + b.mastroW,
          y: b.y + b.alturaTriangulo }
    ];

    const jogador = [
        { x: p.x, y: p.y },
        { x: p.x + p.w, y: p.y },
        { x: p.x, y: p.y + p.h },
        { x: p.x + p.w, y: p.y + p.h }
    ];

    // Eixos horizontal e vertical
    const eixos = [
        { x: 1, y: 0 },
        { x: 0, y: 1 }
    ];

    // Calcula os eixos perpendiculares aos lados do triangulo
    for (let i = 0; i < 3; i++) {
        const proximo = triangulo[(i + 1) % 3];

        const dx = proximo.x - triangulo[i].x;
        const dy = proximo.y - triangulo[i].y;

        eixos.push({ x: -dy, y: dx });
    }

    // Verifica se existe separacao entre os dois objetos
    for (const eixo of eixos) {

        let minTriangulo = Infinity;
        let maxTriangulo = -Infinity;

        let minJogador = Infinity;
        let maxJogador = -Infinity;

        for (const ponto of triangulo) {
            const projecao = ponto.x * eixo.x + ponto.y * eixo.y;

            minTriangulo = Math.min(minTriangulo, projecao);
            maxTriangulo = Math.max(maxTriangulo, projecao);
        }

        for (const ponto of jogador) {
            const projecao = ponto.x * eixo.x + ponto.y * eixo.y;

            minJogador = Math.min(minJogador, projecao);
            maxJogador = Math.max(maxJogador, projecao);
        }

        if (
            maxJogador < minTriangulo ||
            maxTriangulo < minJogador
        ) {
            return false;
        }
    }

    return true;
}
