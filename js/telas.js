/*Arquivo focado na construçao visual de cada tela individual do jogo*/ 

const FONTE = '"Press Start 2P", monospace';
const coloridas = [CORES.amarelo, CORES.azul, CORES.roxo, CORES.vermelho, '#fff'];
 

// Escreve um texto centralizado na horizontal da tela, na altura y
function textoCentral(ctx, texto, y, tamanho, cor, estilo) {
    ctx.save();
    ctx.font = tamanho + 'px ' + FONTE;
    ctx.fillStyle = cor;
    ctx.strokeStyle = cor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if(estilo === 1)
        ctx.fillText(texto, MUNDO_V / 2, y);
    else
        ctx.strokeText(texto, MUNDO_V / 2, y)
    ctx.restore();
}

// Funcao para aplicar a mudança de cor do fundo das telas de forma 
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
    //Titulo Principal
    textoCentral(ctx, 'ColorSwitch', 240, 48, '#fff', 1);

    //Instrucoes para processeguir
    
    textoCentral(ctx, 'Pressione ENTER para começar', 320, 16, '#ccc', 0);
}

// Desenha a tela de tutorial
function desenharTelaTutorial(ctx) {

    // Painel informativo na parte superior
    ctx.save();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, MUNDO_V, 95);
    // Cria os obstaculos do cenario
   
    // Desenha todos os obstaculos
    for (const o of obstaculosT) {
        desenharObstaculo(ctx, o);
    }

    ctx.restore();

    // Titulo
    textoCentral(ctx, 'TUTORIAL', 20, 16, '#fff', 1);

    // Instrucoes de movimentacao
    textoCentral(ctx, 'A / D ou SETAS - MOVIMENTAR', 45, 10, '#fff', 1);

    textoCentral(ctx, 'ESPACO / W / SETA CIMA - PULAR', 65, 10, '#fff', 1);

    // Instrucao da mecanica principal
    textoCentral(ctx, '1, 2, 3, 4 e 5 - TROCAR A COR DO FUNDO', 85, 10, '#f5c518', 1);
    
    //Instrucoes para processeguir - Pisca para chamar atencao
    const duracao = 1.5;
    const i = Math.floor(tempo / duracao) % coloridas.length; 
    textoCentral(ctx, 'Pressione ENTER para continuar', 110, 10, coloridas[i].bg, 1);
    textoCentral(ctx, 'Pressione ENTER para continuar', 110, 10, coloridas[i].bg, 0);

}

function desenharTelaPrimeiraFase(ctx){

    textoCentral(ctx, 'Fase 1', 30, 20, '#fff', 1);

    for (const o of obstaculos1) {
        desenharObstaculo(ctx, o);
    }

    desenharBandeira(ctx, bandeira1);
}

function desenharTelaSegundaFase(ctx) {

    textoCentral(ctx, 'Fase 2', 30, 20, '#fff', 1);

    for (const o of obstaculos2) {
        desenharObstaculo(ctx, o);
    }

    desenharBandeira(ctx, bandeira2);
    
}

function desenharTelaTerceiraFase(ctx) {

    // Titulo da fase
    textoCentral(ctx, 'Fase 3', 30, 20, '#fff', 1);

    // Desenha as paredes e plataformas
    for (const o of obstaculos3) {
        desenharObstaculo(ctx, o);
    }

    // Desenha a bandeira de chegada
    desenharBandeira(ctx, bandeira3);
}

function desenharTelaQuartaFase(ctx) {

    // Titulo da fase
    textoCentral(ctx, 'Fase 4', 30, 20, '#fff', 1);

    // Desenha as paredes e plataformas
    for (const o of obstaculos4) {
        desenharObstaculo(ctx, o);
    }

    // Desenha a bandeira de chegada
    desenharBandeira(ctx, bandeira4);
}

function desenharTelaVitoria(ctx) {

    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, MUNDO_V, MUNDO_H);

    textoCentral(ctx, 'ESSE FOI O NOSSO TRABALHO! :)', 200, 32, '#fff', 1);

    textoCentral(ctx, 'DÊ 10 PRA GENTE SE VOCÊ CURTIU!', 270, 16, '#f5c518', 1);

    textoCentral(ctx, 'CONTINUA NA FEIRA DE PROFISSÕES...', 340, 12, '#aaa', 0);
}

