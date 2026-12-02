// ==========================================================
// Quiz de Programação — lógica do jogo
// ==========================================================

// ---------- Banco de perguntas ----------
// Cada pergunta é um objeto: o enunciado, as alternativas, o texto da
// alternativa certa e uma explicação curta mostrada na revisão final.

const bancoDePerguntas = [
  {
    enunciado: "Qual método adiciona um item ao final de um array em JavaScript?",
    alternativas: ["push()", "pop()", "shift()", "unshift()"],
    correta: "push()",
    explicacao: "push() adiciona no final; pop() remove do final; unshift() adiciona no início."
  },
  {
    enunciado: "O que significa a sigla HTML?",
    alternativas: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "HyperTransfer Machine Language",
      "Home Tool Markup Language"
    ],
    correta: "HyperText Markup Language",
    explicacao: "HTML é uma linguagem de marcação de hipertexto: estrutura o conteúdo da página."
  },
  {
    enunciado: "Qual propriedade CSS define o espaçamento interno de um elemento?",
    alternativas: ["padding", "margin", "border", "gap"],
    correta: "padding",
    explicacao: "padding é o espaço entre o conteúdo e a borda; margin é o espaço fora da borda."
  },
  {
    enunciado: "Qual é o resultado de typeof [] em JavaScript?",
    alternativas: ["\"object\"", "\"array\"", "\"list\"", "\"undefined\""],
    correta: "\"object\"",
    explicacao: "Arrays são objetos em JavaScript. Para testar se é array, use Array.isArray()."
  },
  {
    enunciado: "Qual operador do JavaScript compara valor e tipo ao mesmo tempo?",
    alternativas: ["===", "==", "=", "=>"],
    correta: "===",
    explicacao: "=== é a igualdade estrita: 1 === \"1\" é false, mas 1 == \"1\" é true."
  },
  {
    enunciado: "Em SQL, qual comando busca dados de uma tabela?",
    alternativas: ["SELECT", "INSERT", "UPDATE", "DELETE"],
    correta: "SELECT",
    explicacao: "SELECT consulta; INSERT insere; UPDATE altera; DELETE remove linhas."
  },
  {
    enunciado: "Qual comando do Git envia os commits locais para o repositório remoto?",
    alternativas: ["git push", "git pull", "git commit", "git clone"],
    correta: "git push",
    explicacao: "git push envia; git pull traz as mudanças do remoto para a sua máquina."
  },
  {
    enunciado: "Em Python, qual palavra-chave define uma função?",
    alternativas: ["def", "function", "func", "fn"],
    correta: "def",
    explicacao: "Em Python se escreve def nome(): — function é a palavra usada em JavaScript."
  },
  {
    enunciado: "Qual estrutura de dados segue a regra \"último a entrar, primeiro a sair\"?",
    alternativas: ["Pilha", "Fila", "Árvore", "Grafo"],
    correta: "Pilha",
    explicacao: "A pilha é LIFO (last in, first out). A fila é FIFO: o primeiro a entrar sai primeiro."
  },
  {
    enunciado: "Qual método do DOM retorna o primeiro elemento que corresponde a um seletor CSS?",
    alternativas: ["querySelector()", "querySelectorAll()", "getElementsByClassName()", "createElement()"],
    correta: "querySelector()",
    explicacao: "querySelector() devolve o primeiro elemento; querySelectorAll() devolve todos."
  },
  {
    enunciado: "Quantos bits formam um byte?",
    alternativas: ["8", "4", "16", "32"],
    correta: "8",
    explicacao: "Um byte tem 8 bits, o que permite representar 256 valores diferentes."
  },
  {
    enunciado: "Em Java, qual palavra-chave faz uma classe herdar de outra?",
    alternativas: ["extends", "implements", "inherits", "super"],
    correta: "extends",
    explicacao: "extends cria a herança entre classes; implements é usado com interfaces."
  },
  {
    enunciado: "Qual valor de display transforma um elemento em contêiner Flexbox?",
    alternativas: ["flex", "block", "inline", "grid"],
    correta: "flex",
    explicacao: "Com display: flex os filhos passam a ser organizados em linha ou coluna pelo Flexbox."
  },
  {
    enunciado: "Em JavaScript, quanto vale a expressão 0.1 + 0.2 === 0.3?",
    alternativas: ["false", "true", "undefined", "NaN"],
    correta: "false",
    explicacao: "Números com vírgula são aproximados em binário: 0.1 + 0.2 dá 0.30000000000000004."
  },
  {
    enunciado: "Qual código de status HTTP indica que a página não foi encontrada?",
    alternativas: ["404", "200", "500", "301"],
    correta: "404",
    explicacao: "404 é \"não encontrado\"; 200 é sucesso; 500 é erro no servidor; 301 é redirecionamento."
  }
];

// ---------- Configurações ----------

const TOTAL_DE_PERGUNTAS = 10;

// ---------- Estado da partida ----------
// Tudo o que muda durante o jogo fica guardado neste objeto.

const estado = {
  perguntas: [],    // as perguntas sorteadas para esta partida
  indiceAtual: 0,   // posição da pergunta que está na tela
  pontos: 0
};

// ---------- Elementos da página ----------

const telaInicio = document.querySelector("#tela-inicio");
const telaJogo = document.querySelector("#tela-jogo");
const telaFim = document.querySelector("#tela-fim");
const botaoComecar = document.querySelector("#botao-comecar");

const textoNumeroPergunta = document.querySelector("#numero-pergunta");
const textoTotalPerguntas = document.querySelector("#total-perguntas");
const textoPontos = document.querySelector("#pontos");
const barraProgresso = document.querySelector("#barra-progresso");
const textoEnunciado = document.querySelector("#enunciado");
const listaAlternativas = document.querySelector("#lista-alternativas");

// ---------- Funções auxiliares ----------

// Devolve uma cópia embaralhada do array (algoritmo de Fisher-Yates)
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Sorteia as perguntas da partida e embaralha as alternativas de cada uma
function sortearPerguntas() {
  const sorteadas = embaralhar(bancoDePerguntas).slice(0, TOTAL_DE_PERGUNTAS);
  return sorteadas.map(function (pergunta) {
    return { ...pergunta, alternativas: embaralhar(pergunta.alternativas) };
  });
}

// ---------- Troca de telas ----------

// Mostra apenas a tela recebida e esconde as outras
function mostrarTela(telaVisivel) {
  const telas = [telaInicio, telaJogo, telaFim];
  for (const tela of telas) {
    tela.classList.toggle("oculta", tela !== telaVisivel);
  }
}

// ---------- Partida ----------

function comecarJogo() {
  estado.perguntas = sortearPerguntas();
  estado.indiceAtual = 0;
  estado.pontos = 0;

  textoTotalPerguntas.textContent = TOTAL_DE_PERGUNTAS;
  barraProgresso.max = TOTAL_DE_PERGUNTAS;

  mostrarTela(telaJogo);
  mostrarPergunta();
}

// Coloca na tela a pergunta atual e cria um botão para cada alternativa
function mostrarPergunta() {
  const pergunta = estado.perguntas[estado.indiceAtual];

  textoNumeroPergunta.textContent = estado.indiceAtual + 1;
  textoPontos.textContent = estado.pontos;
  barraProgresso.value = estado.indiceAtual;
  barraProgresso.textContent = `${estado.indiceAtual} de ${TOTAL_DE_PERGUNTAS}`;
  textoEnunciado.textContent = pergunta.enunciado;

  listaAlternativas.innerHTML = "";
  pergunta.alternativas.forEach(function (alternativa, posicao) {
    const item = document.createElement("li");
    const botao = document.createElement("button");
    const atalho = document.createElement("span");

    botao.type = "button";
    botao.className = "alternativa";
    botao.dataset.alternativa = alternativa;

    atalho.className = "atalho";
    atalho.textContent = posicao + 1;

    botao.append(atalho, alternativa);
    item.append(botao);
    listaAlternativas.append(item);
  });
}

// ---------- Eventos ----------

botaoComecar.addEventListener("click", comecarJogo);
