//Arquivos para armazenar as cores principais pro codigo
const CORES = {
    neutra: {nome: 'neutra', bg: '#555555'},
    amarelo: {nome: 'amarelo', bg: '#f5c518'},
    azul: {nome: 'azul', bg: '#2ea8ff'},
    roxo: {nome: 'roxo', bg: '#a43bff'},
    vermelho: {nome: 'vermelho', bg: '#e20101'}
};

let corAtual = CORES.neutra;

// Cria como objeto a lista de cores
const listaCores = Object.values(CORES); 

