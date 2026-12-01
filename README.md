# ColorSwitch

Projeto Final de Computação Gráfica (HTML5 Canvas 2D) — Prof. Almir David Valente Santiago

## Integrantes

- Guilherme Izidorio Rocha dos Santos
- Pedro Henrique Mendes Oliveira

## Descrição

**ColorSwitch** é um jogo de plataforma 2D em que o jogador controla um personagem preto até a bandeira branca de chegada de cada fase. A mecânica principal é a **cor do fundo**: o jogador altera a cor do cenário e, com isso, muda quais obstáculos podem ser atravessados.

- Um obstáculo colorido fica **intangível** (pode ser atravessado) quando a cor dele é **igual à cor do fundo** atual.
- Obstáculos de outra cor continuam **sólidos**.
- Obstáculos **cinza-escuro** (`#333` / `#333333`) são sempre sólidos.
- Obstáculos **vermelhos** (`#e20101`) que estão sólidos **reiniciam** o jogador na posição inicial da fase ao serem tocados (para atravessá-los, o fundo deve estar vermelho).

O jogo conta com tela inicial animada, uma fase interativa de tutorial, 4 fases com dificuldade crescente e uma tela final de vitória. Toda a renderização é feita com HTML5 Canvas 2D e JavaScript puro, sem bibliotecas ou frameworks gráficos externos.

## Como executar

1. Baixe ou clone a pasta `Jogo-ColorSwitch`.
2. Abra o arquivo `index.html` diretamente em um navegador moderno (Chrome, Edge, Firefox ou Opera).
3. Não é necessário servidor local para rodar o jogo (caso esteja sem acesso à internet para carregar a fonte via Google Fonts, o jogo utiliza `monospace` como fallback automaticamente).

## Controles

| Tecla | Ação |
|---|---|
| `A` / `D` ou `←` / `→` | Mover para esquerda / direita |
| `Espaço`, `W` ou `↑` | Pular |
| `1` | Fundo amarelo (`#f5c518`) |
| `2` | Fundo azul (`#2ea8ff`) |
| `3` | Fundo roxo (`#a43bff`) |
| `4` | Fundo vermelho (`#e20101`) |
| `5` | Fundo neutro / cinza (`#555555`) |
| `Enter` | Avançar da tela inicial e do tutorial |

**Objetivo:** alcançar a bandeira branca no fim de cada fase, alternando a cor do fundo para atravessar barreiras ou torná-las plataformas sólidas.

## Estrutura da pasta

Jogo-ColorSwitch/
├── index.html          # Página HTML, elemento <canvas> e carregamento dos scripts
├── style.css           # Centralização do canvas, estilização e @font-face
├── fontes/
│   └── PressStart2P-Regular.ttf
└── js/
    ├── colors.js       # Paleta de cores do jogo e estado da cor atual do fundo
    ├── input.js        # Leitura do teclado e bloqueio de rolagem da página
    ├── telas.js        # Desenho das telas (título, tutorial, fases 1 a 4 e vitória)
    ├── player.js       # Criação, física, movimentação e desenho do personagem
    ├── obstaculo.js    # Criação, desenho e colisão AABB dos obstáculos
    ├── bandeira.js     # Bandeira de chegada (desenho vetorial e colisão SAT)
    └── main.js         # Configuração do canvas, fases, estados e loop principal

## Recursos do Canvas utilizados e onde aparecem

| Recurso | Arquivo : linha(s) | Para que é usado |
|---|---|---|
| Elemento `<canvas>` | `index.html:11` | Área de exibição gráfica do jogo |
| `getContext('2d')` | `main.js:9-10` | Obtém o contexto de renderização 2D |
| Sistema de coordenadas (origem no canto superior esquerdo, `y` cresce para baixo) | `main.js:4` · `player.js:6-7` | Mundo lógico de `960×540` com chão em `y = 440`; pulo usa velocidade negativa (`-620`) e gravidade positiva (`1800`) |
| `scale()` (suporte a telas High-DPI) | `main.js:11-16` | Ajusta a resolução interna pelo `devicePixelRatio` mantendo a escala lógica de `960×540` |
| `translate()` | `player.js:52` | Desloca a origem do contexto para `(p.x, p.y)` antes de desenhar o personagem |
| `save()` / `restore()` | `telas.js:9,19` · `telas.js:33,36` · `telas.js:49,60` · `player.js:51,64` · `bandeira.js:20,38` | Isola estados de estilo (`font`, `fillStyle`, `strokeStyle`, alinhamentos) e transformações (`translate`) |
| `font` | `telas.js:3,10` | Define o tamanho e a fonte retrô `"Press Start 2P", monospace` |
| `textAlign` e `textBaseline` | `telas.js:13-14` | Centraliza os textos horizontalmente (`'center'`) e verticalmente (`'middle'`) |
| `fillText()` e `strokeText()` | `telas.js:15-18` | Desenha textos preenchidos (`estilo === 1`) ou contornados (títulos, instruções e mensagens) |
| `fillStyle` | `main.js:222,225` · `telas.js:11,26,34,51,134` · `obstaculo.js:17` · `player.js:54,57` · `bandeira.js:23,35` | Define as cores do fundo dinâmico, chão, painéis translúcidos, textos, obstáculos, personagem e bandeira |
| `strokeStyle` | `telas.js:12` | Define a cor do contorno de textos desenhados com `strokeText()` |
| `fillRect()` | `main.js:223,226` · `telas.js:32,35,52,135` · `obstaculo.js:18` · `player.js:55` · `bandeira.js:24` | Desenha o fundo, o chão, os painéis de UI, os obstáculos, o corpo do personagem e o mastro da bandeira |
| `beginPath()` + `arc()` + `fill()` | `player.js:60-63` | Desenha os dois olhos circulares do personagem que acompanham a direção (`p.facing`) |
| `beginPath()` + `moveTo()` + `lineTo()` + `closePath()` + `fill()` | `bandeira.js:27-36` | Desenha o polígono triangular branco da bandeira de chegada |
| Animação com `requestAnimationFrame` e *delta time* | `main.js:232-239,277,281` | Controla o loop principal do jogo e a transição cíclica de cores na tela inicial e no tutorial |
| Carregamento assíncrono de fonte (`document.fonts.load`) | `main.js:279-281` | Aguarda o carregamento da fonte antes de iniciar o primeiro quadro do loop |
| `@font-face` (fonte local) | `style.css:19-22` | Carrega `fontes/PressStart2P-Regular.ttf` localmente para funcionar também offline |

## Interatividade

A entrada do teclado é capturada globalmente em `input.js:8-21` (`keydown`, `keyup` e `blur` para limpar teclas presas ao perder foco) e consumida em `player.js:19-29` (movimentação horizontal e pulo) e em `main.js:102-123` (troca de cor do fundo pelas teclas `1` a `5` e transição entre telas com `Enter`).

## Principais decisões técnicas

- **Separação de responsabilidades:** cada módulo `.js` isola uma camada do jogo (`colors.js`, `input.js`, `telas.js`, `player.js`, `obstaculo.js`, `bandeira.js` e `main.js`).
- **Física independente de taxa de quadros (*delta time*):** em `main.js:237` (`dt = Math.min((now - last) / 1000, 0.05)`), o intervalo entre quadros é limitado e aplicado às equações de velocidade e gravidade em `player.js:32-34`.
- **Colisão com obstáculos (AABB):** `obstaculo.js:22-29` detecta intersecção entre retângulos e `obstaculo.js:52-78` resolve a colisão empurrando o jogador pelo eixo de menor sobreposição.
- **Mecânica de intangibilidade por cor:** `obstaculo.js:37-39` ignora a colisão sempre que `o.cor` coincide com a cor atual do fundo (`corFundo`).
- **Colisão com a bandeira triangular (SAT):** `bandeira.js:43-108` implementa o Teorema dos Eixos Separadores (*Separating Axis Theorem*) projetando os vértices do triângulo da bandeira e o retângulo do jogador nos eixos normais para precisão exata na chegada.
- **Máquina de estados:** a variável `estado` (`main.js:5`) gerencia o fluxo entre `'titulo'`, `'tutorial'`, `'fase1'`, `'fase2'`, `'fase3'`, `'fase4'` e `'vitoria'`.

## Tecnologias

HTML5, CSS3 e JavaScript puro (Canvas 2D), sem bibliotecas gráficas externas.
