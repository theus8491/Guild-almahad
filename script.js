const tela = document.getElementById("telaBloqueio");
const conteudo = document.getElementById("conteudoPrincipal");
const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");
const msgNao = document.getElementById("mensagemNao");

btnSim.addEventListener("click", () => {
  tela.style.display = "none";
  conteudo.classList.remove("oculto");
  document.body.style.overflow = "auto"; // liberar scroll
});

btnNao.addEventListener("click", () => {
  msgNao.textContent = "ALMAHAD RECRUTA ATIVOS PM AOY, AGNUS, SHZERO. ⚠️";
});
