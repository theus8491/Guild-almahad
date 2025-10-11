document.addEventListener("DOMContentLoaded", () => {
  // ================== Tela de Bloqueio ==================
  const btnSim = document.getElementById("btnSim");
  const btnNao = document.getElementById("btnNao");
  const telaBloqueio = document.getElementById("telaBloqueio");
  const conteudoPrincipal = document.getElementById("conteudoPrincipal");
  const mensagemNao = document.getElementById("mensagemNao");

  btnSim.addEventListener("click", () => {
    telaBloqueio.style.display = "none";
    conteudoPrincipal.classList.remove("oculto");
  });

  btnNao.addEventListener("click", () => {
    mensagemNao.textContent = "Apenas membros da Guild Almahad podem acessar o cronograma. ⚔️";
  });

  // ================== Filtros ==================
  const botoesFiltro = document.querySelectorAll(".filtro-btn");
  const linhasTabela = document.querySelectorAll("tr[data-categoria]");

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      // Remove 'ativo' de todos e adiciona no clicado
      botoesFiltro.forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");

      const filtro = botao.getAttribute("data-filtro");

      linhasTabela.forEach((linha) => {
        const categoria = linha.getAttribute("data-categoria");

        // Mostra todas ou filtra pela categoria
        if (filtro === "todos" || categoria === filtro) {
          linha.style.display = "";
          linha.style.animation = "fadeIn 0.5s ease";
        } else {
          linha.style.display = "none";
        }
      });
    });
  });

  // ================== Ativar filtro "Todos" no carregamento ==================
  const btnTodos = document.querySelector('.filtro-btn[data-filtro="todos"]');
  if (btnTodos) {
    btnTodos.classList.add("ativo");
  }
});
