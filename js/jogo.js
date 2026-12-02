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
const PONTOS_POR_ACERTO = 100;
const SEGUNDOS_POR_PERGUNTA = 15;
const BONUS_POR_SEGUNDO = 10;
const SEGUNDOS_DE_ALERTA = 5;  // abaixo disso o tempo fica vermelho
const CHAVE_DO_RECORDE = "quizProgramacaoRecorde";

// ---------- Estado da partida ----------
// Tudo o que muda durante o jogo fica guardado neste objeto.

const estado = {
  perguntas: [],      // as perguntas sorteadas para esta partida
  indiceAtual: 0,     // posição da pergunta que está na tela
  pontos: 0,
  acertos: 0,
  respondida: false,  // impede responder a mesma pergunta duas vezes
  respostas: [],      // o que o jogador marcou em cada pergunta (usado na revisão)
  tempoRestante: SEGUNDOS_POR_PERGUNTA,
  idTemporizador: null
};

// ---------- Elementos da página ----------

const telaInicio = document.querySelector("#tela-inicio");
const telaJogo = document.querySelector("#tela-jogo");
const telaFim = document.querySelector("#tela-fim");
const botaoComecar = document.querySelector("#botao-comecar");

const textoNumeroPergunta = document.querySelector("#numero-pergunta");
const textoTotalPerguntas = document.querySelector("#total-perguntas");
const textoPontos = document.querySelector("#pontos");
const textoTempo = document.querySelector("#tempo");
const caixaTempo = document.querySelector("#caixa-tempo");
const barraProgresso = document.querySelector("#barra-progresso");
const textoEnunciado = document.querySelector("#enunciado");
const listaAlternativas = document.querySelector("#lista-alternativas");
const textoFeedback = document.querySelector("#feedback");
const botaoProxima = document.querySelector("#botao-proxima");

const textoMensagemFinal = document.querySelector("#mensagem-final");
const textoPontosFinais = document.querySelector("#pontos-finais");
const textoAcertosFinais = document.querySelector("#acertos-finais");
const listaRevisao = document.querySelector("#lista-revisao");
const botaoReiniciar = document.querySelector("#botao-reiniciar");
const textoRecordeInicio = document.querySelector("#recorde-inicio");
const textoRecordeFinal = document.querySelector("#recorde-final");
const textoNovoRecorde = document.createElement("p");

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

// ---------- Recorde (salvo no navegador com localStorage) ----------
// O try/catch evita erro no console quando o navegador bloqueia o armazenamento.

function lerRecorde() {
  try {
    return Number(localStorage.getItem(CHAVE_DO_RECORDE)) || 0;
  } catch (erro) {
    return 0;
  }
}

function salvarRecorde(pontos) {
  try {
    localStorage.setItem(CHAVE_DO_RECORDE, pontos);
  } catch (erro) {
    // Sem armazenamento disponível: o recorde só vale até fechar a página
  }
}

// ---------- Temporizador ----------

function iniciarTemporizador() {
  pararTemporizador();
  estado.tempoRestante = SEGUNDOS_POR_PERGUNTA;
  atualizarTempoNaTela();
  estado.idTemporizador = setInterval(contarUmSegundo, 1000);
}

function pararTemporizador() {
  clearInterval(estado.idTemporizador);
  estado.idTemporizador = null;
}

function contarUmSegundo() {
  estado.tempoRestante--;
  atualizarTempoNaTela();
  if (estado.tempoRestante <= 0) {
    responder(null);  // null significa que o tempo acabou sem resposta
  }
}

function atualizarTempoNaTela() {
  textoTempo.textContent = estado.tempoRestante;
  caixaTempo.classList.toggle("tempo-acabando", estado.tempoRestante <= SEGUNDOS_DE_ALERTA);
}

// ---------- Partida ----------

// Volta o estado ao ponto de partida, sem recarregar a página
function zerarEstado() {
  pararTemporizador();
  estado.perguntas = sortearPerguntas();
  estado.indiceAtual = 0;
  estado.pontos = 0;
  estado.acertos = 0;
  estado.respondida = false;
  estado.respostas = [];
}

// Usada tanto pelo botão "Começar" quanto pelo "Jogar de novo"
function comecarJogo() {
  zerarEstado();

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
  textoFeedback.textContent = "";
  textoFeedback.classList.remove("feedback-certo", "feedback-errado");
  botaoProxima.classList.add("oculta");
  estado.respondida = false;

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

  iniciarTemporizador();
}

// Confere a alternativa escolhida, soma os pontos e mostra o resultado
function responder(alternativaEscolhida) {
  if (estado.respondida) {
    return;
  }
  estado.respondida = true;
  pararTemporizador();

  const pergunta = estado.perguntas[estado.indiceAtual];
  const acertou = alternativaEscolhida === pergunta.correta;

  if (acertou) {
    const bonus = estado.tempoRestante * BONUS_POR_SEGUNDO;
    const ganho = PONTOS_POR_ACERTO + bonus;
    estado.acertos++;
    estado.pontos += ganho;
    textoFeedback.textContent = `Certo! +${ganho} pontos (${bonus} de bônus pelo tempo).`;
    textoFeedback.classList.add("feedback-certo");
  } else if (alternativaEscolhida === null) {
    textoFeedback.textContent = `Tempo esgotado! A resposta certa é: ${pergunta.correta}`;
    textoFeedback.classList.add("feedback-errado");
  } else {
    textoFeedback.textContent = `Errado. A resposta certa é: ${pergunta.correta}`;
    textoFeedback.classList.add("feedback-errado");
  }

  estado.respostas.push({
    pergunta: pergunta,
    escolhida: alternativaEscolhida,
    acertou: acertou
  });

  textoPontos.textContent = estado.pontos;
  marcarAlternativas(pergunta.correta, alternativaEscolhida);
  botaoProxima.classList.remove("oculta");
  botaoProxima.focus();
}

// Pinta de verde a alternativa certa e de vermelho a escolhida, se estiver errada
function marcarAlternativas(correta, escolhida) {
  const botoes = listaAlternativas.querySelectorAll(".alternativa");
  for (const botao of botoes) {
    const texto = botao.dataset.alternativa;
    botao.disabled = true;
    if (texto === correta) {
      botao.classList.add("certa");
    } else if (texto === escolhida) {
      botao.classList.add("errada");
    }
  }
}

function irParaProximaPergunta() {
  estado.indiceAtual++;
  if (estado.indiceAtual < TOTAL_DE_PERGUNTAS) {
    mostrarPergunta();
  } else {
    terminarJogo();
  }
}

// ---------- Fim de jogo ----------

function terminarJogo() {
  const recordeAnterior = lerRecorde();
  const bateuRecorde = estado.pontos > recordeAnterior;
  if (bateuRecorde) {
    salvarRecorde(estado.pontos);
  }

  textoMensagemFinal.textContent = escolherMensagemFinal(estado.acertos);
  textoPontosFinais.textContent = estado.pontos;
  textoAcertosFinais.textContent = `${estado.acertos} de ${TOTAL_DE_PERGUNTAS}`;
  textoRecordeFinal.textContent = Math.max(estado.pontos, recordeAnterior);
  textoRecordeInicio.textContent = Math.max(estado.pontos, recordeAnterior);

  // Aviso de novo recorde: criado pelo JavaScript e colocado logo após a mensagem
  textoNovoRecorde.className = "novo-recorde";
  textoNovoRecorde.textContent = "Novo recorde!";
  if (bateuRecorde) {
    textoMensagemFinal.after(textoNovoRecorde);
  } else {
    textoNovoRecorde.remove();
  }

  montarRevisao();
  mostrarTela(telaFim);
}

// Escolhe a mensagem de acordo com o número de acertos
function escolherMensagemFinal(acertos) {
  if (acertos === TOTAL_DE_PERGUNTAS) {
    return "Gabaritou! Você acertou todas as perguntas.";
  } else if (acertos >= 7) {
    return "Muito bem! Você manda bem em programação.";
  } else if (acertos >= 4) {
    return "Bom começo! Veja a revisão e tente de novo.";
  } else {
    return "Não desanime: leia as explicações abaixo e jogue outra vez.";
  }
}

// Cria um item na lista de revisão para cada pergunta respondida
function montarRevisao() {
  listaRevisao.innerHTML = "";
  for (const resposta of estado.respostas) {
    const item = document.createElement("li");
    const enunciado = document.createElement("p");
    const suaResposta = document.createElement("p");
    const explicacao = document.createElement("p");

    item.classList.add(resposta.acertou ? "revisao-certa" : "revisao-errada");
    enunciado.className = "revisao-enunciado";
    enunciado.textContent = resposta.pergunta.enunciado;

    if (resposta.acertou) {
      suaResposta.textContent = `Você acertou: ${resposta.pergunta.correta}`;
    } else if (resposta.escolhida === null) {
      suaResposta.textContent = `Tempo esgotado · Certa: ${resposta.pergunta.correta}`;
    } else {
      suaResposta.textContent = `Sua resposta: ${resposta.escolhida} · Certa: ${resposta.pergunta.correta}`;
    }

    explicacao.className = "revisao-explicacao";
    explicacao.textContent = resposta.pergunta.explicacao;

    item.append(enunciado, suaResposta, explicacao);
    listaRevisao.append(item);
  }
}

// ---------- Eventos ----------

textoRecordeInicio.textContent = lerRecorde();

botaoComecar.addEventListener("click", comecarJogo);
botaoProxima.addEventListener("click", irParaProximaPergunta);
botaoReiniciar.addEventListener("click", comecarJogo);

// Teclas 1 a 4 escolhem a alternativa correspondente durante a partida
document.addEventListener("keydown", function (evento) {
  const partidaNaTela = !telaJogo.classList.contains("oculta");
  if (!partidaNaTela || estado.respondida || evento.repeat) {
    return;
  }

  const numero = Number(evento.key);
  const botoes = listaAlternativas.querySelectorAll(".alternativa");
  if (numero >= 1 && numero <= botoes.length) {
    responder(botoes[numero - 1].dataset.alternativa);
  }
});

// Um único ouvinte na lista atende os cliques em todas as alternativas
listaAlternativas.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".alternativa");
  if (botao) {
    responder(botao.dataset.alternativa);
  }
});
