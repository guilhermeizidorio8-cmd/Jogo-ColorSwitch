// Escreve um texto centralizado na horizontal da tela, na altura y

const FONTE = '"Press Start 2P", monospace';

function textoCentral(ctx, texto, y, tamanho, cor) {
    ctx.save();
    ctx.font = tamanho + 'px' + FONTE;
    ctx.fillStyle = cor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(texto, MUNDO_V / 2, y);
    ctx.restore();
}

function desenharTitulo(ctx, tempo) {
    const duracao = 1.5; // segundos por cor
    const i = Math.floor(tempo / duracao) % listaCores.length;
    ctx.fillStyle = listaCores[i].bg;
    ctx.fillRect(0, 0, MUNDO_V, MUNDO_H);
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(0, 150, MUNDO_V, 220);
    ctx.restore();
    textoCentral(ctx, 'ColorSwitch', 200, 48, '#fff');
    textoCentral(ctx, 'Pressione ENTER para começar', 320, 16, '#ccc');
}