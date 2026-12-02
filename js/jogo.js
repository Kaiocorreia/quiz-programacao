// ==========================================================
// Quiz de Programação — lógica do jogo
// ==========================================================

// ---------- Elementos da página ----------

const telaInicio = document.querySelector("#tela-inicio");
const telaJogo = document.querySelector("#tela-jogo");
const telaFim = document.querySelector("#tela-fim");
const botaoComecar = document.querySelector("#botao-comecar");

// ---------- Troca de telas ----------

// Mostra apenas a tela recebida e esconde as outras
function mostrarTela(telaVisivel) {
  const telas = [telaInicio, telaJogo, telaFim];
  for (const tela of telas) {
    tela.classList.toggle("oculta", tela !== telaVisivel);
  }
}

function comecarJogo() {
  mostrarTela(telaJogo);
}

// ---------- Eventos ----------

botaoComecar.addEventListener("click", comecarJogo);
