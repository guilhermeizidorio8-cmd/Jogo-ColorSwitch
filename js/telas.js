/*Arquivo focado na construçao visual de cada tela individual do jogo*/ 

const FONTE = '"Press Start 2P", monospace';

// Escreve um texto centralizado na horizontal da tela, na altura y
function textoCentral(ctx, texto, y, tamanho, cor) {
    ctx.save();
    ctx.font = tamanho + 'px ' + FONTE;
    ctx.fillStyle = cor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(texto, MUNDO_V / 2, y);
    ctx.restore();
}

/*Funcao para aplicar a mudança de cor do fundo das telas de forma 
 automatica (Necessario para a tela de Titulo e para a tela de carregamento)*/
function fundoAnimado(ctx, tempo){
    const duracao = 1.5; // segundos por cor
    const i = Math.floor(tempo / duracao) % listaCores.length; 
    ctx.fillStyle = listaCores[i].bg;
}

//Desenha a tela inicial do game
function desenharTelaPrincipal(ctx, tempo) {
    fundoAnimado(ctx, tempo);
    ctx.fillRect(0, 0, MUNDO_V, MUNDO_H);
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(0, 150, MUNDO_V, 220);
    ctx.restore();
    textoCentral(ctx, 'ColorSwitch', 200, 48, '#fff');
    textoCentral(ctx, 'Pressione ENTER para começar', 320, 16, '#ccc');
}

// Desenha a tela de tutorial
function desenharTelaTutorial(ctx) {

    // Painel informativo na parte superior
    ctx.save();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, MUNDO_V, 95);

    ctx.restore();

    // Titulo
    textoCentral(ctx, 'TUTORIAL', 20, 16, '#fff');

    // Instrucoes de movimentacao
    textoCentral(ctx, 'A / D ou SETAS - MOVIMENTAR', 45, 10, '#fff');

    textoCentral(ctx, 'ESPACO / W / SETA CIMA - PULAR', 65, 10, '#fff');

    // Instrucao da mecanica principal
    textoCentral(ctx, '1, 2, 3 e 4 - TROCAR A COR DO FUNDO', 85, 10, '#f5c518');

}
