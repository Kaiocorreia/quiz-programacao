# Quiz de Programação

Jogo de perguntas e respostas sobre programação, feito com HTML, CSS e JavaScript puro, sem bibliotecas.
Trabalho C3 da disciplina de Desenvolvimento Web — FAESA Centro Universitário.

**Jogue aqui:** https://kaiocorreia.github.io/portfolio/quiz/

O jogo é publicado pelo GitHub Pages do repositório do portfólio, na pasta `quiz/`. Este repositório guarda o código-fonte.

## Como jogar

1. Clique em **Começar**.
2. Responda a 10 perguntas sorteadas de um banco de 15. Cada uma tem 4 alternativas e só uma está certa.
3. Escolha a alternativa com o mouse, com o toque ou com as teclas **1** a **4**.
4. Você tem **15 segundos** por pergunta. Se o tempo acabar, conta como erro.
5. Cada acerto vale **100 pontos**, mais **10 pontos por segundo** que sobrou.
6. Depois de responder, clique em **Próxima pergunta** ou aperte **Enter**.
7. No fim aparecem os pontos, os acertos, o recorde e a revisão de cada resposta com uma explicação.
8. **Jogar de novo** começa outra partida sem recarregar a página.

O recorde fica salvo no navegador (`localStorage`).

## Organização

| Caminho          | Conteúdo                                   |
| ---------------- | ------------------------------------------ |
| `index.html`     | Estrutura das três telas: início, partida e fim |
| `css/estilo.css` | Toda a estilização                         |
| `js/jogo.js`     | Toda a lógica do jogo                      |

### Como o código está dividido (`js/jogo.js`)

- **`bancoDePerguntas`**: array de objetos com o enunciado, as alternativas, a resposta certa e a explicação.
- **`estado`**: objeto com tudo o que muda na partida (perguntas sorteadas, pergunta atual, pontos, acertos, respostas, tempo).
- **`embaralhar` / `sortearPerguntas`**: sorteiam as perguntas e a ordem das alternativas (algoritmo de Fisher-Yates, com laço `for`).
- **`mostrarPergunta`**: atualiza a tela e cria os botões das alternativas com `createElement`.
- **`responder` / `marcarAlternativas`**: conferem a resposta, somam os pontos e pintam as alternativas com `classList`.
- **`iniciarTemporizador` / `contarUmSegundo`**: contagem regressiva com `setInterval`.
- **`terminarJogo` / `montarRevisao`**: placar final, recorde e revisão das respostas.
- **`zerarEstado` / `comecarJogo`**: reiniciam a partida sem recarregar a página.
- Eventos com `addEventListener`: cliques nos botões, clique nas alternativas (um ouvinte só, na lista) e teclado (`keydown`).

## Declaração de uso de inteligência artificial

O código deste jogo (`index.html`, `css/estilo.css` e `js/jogo.js`), as perguntas do quiz e este README
foram escritos pelo assistente de IA **Claude**, da Anthropic, a meu pedido.

Eu escolhi o tipo de jogo (quiz) e o tema das perguntas (programação).
