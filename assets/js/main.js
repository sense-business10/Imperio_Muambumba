/* IMPÉRIO MUAMBUMBA — interacções do site (sem dependências) */
(function () {
  "use strict";

  /* Altura real do cabeçalho, para o hero ocupar exactamente o ecrã ---- */
  var topo = document.querySelector(".topo");
  function medirTopo() { if (topo) document.documentElement.style.setProperty("--topo-altura", topo.offsetHeight + "px"); }
  medirTopo();
  window.addEventListener("resize", medirTopo);

  /* Menu em telemóvel ---------------------------------------------------- */
  var botao = document.querySelector(".menu-botao");
  var menu = document.getElementById("menu-principal");
  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
      botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aberto")) {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
        botao.focus();
      }
    });
  }

  /* Ano no rodapé -------------------------------------------------------- */
  document.querySelectorAll("[data-ano]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });


  /* Obras em destaque no hero (roda a cada 6 s, pausa ao passar o rato) -- */
  var destaque = document.querySelector(".destaque");
  if (destaque) {
    var itens = destaque.querySelectorAll(".destaque-item");
    var pontos = destaque.querySelectorAll(".destaque-ponto");
    var pausa = destaque.querySelector(".destaque-pausa");
    var atual = 0, temporizador = null, parado = false;
    var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function mostrar(i) {
      itens[atual].classList.remove("ativo");
      pontos[atual].removeAttribute("aria-current");
      atual = (i + itens.length) % itens.length;
      itens[atual].classList.add("ativo");
      pontos[atual].setAttribute("aria-current", "true");
    }
    function iniciar() { if (!parado && !semMovimento && !temporizador) temporizador = setInterval(function () { mostrar(atual + 1); }, 6000); }
    function parar() { clearInterval(temporizador); temporizador = null; }
    pontos.forEach(function (p, i) { p.addEventListener("click", function () { mostrar(i); }); });
    pausa.addEventListener("click", function () {
      parado = !parado;
      pausa.setAttribute("aria-pressed", parado ? "true" : "false");
      pausa.setAttribute("aria-label", parado ? "Retomar" : "Pausar");
      parado ? parar() : iniciar();
    });
    destaque.addEventListener("mouseenter", parar);
    destaque.addEventListener("mouseleave", iniciar);
    destaque.addEventListener("focusin", parar);
    destaque.addEventListener("focusout", iniciar);
    if (semMovimento) { parado = true; pausa.hidden = true; }
    iniciar();
  }

  /* Filtro de obras ------------------------------------------------------ */
  var filtros = document.querySelectorAll(".filtro");
  var obras = document.querySelectorAll(".obra[data-categoria]");
  filtros.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filtro");
      filtros.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
      obras.forEach(function (o) {
        o.hidden = !(cat === "todas" || o.getAttribute("data-categoria") === cat);
      });
    });
  });

  /* Ampliar fotografia (lightbox) --------------------------------------- */
  var caixa = document.getElementById("lightbox");
  if (caixa && typeof caixa.showModal === "function") {
    var img = caixa.querySelector("img");
    var legenda = caixa.querySelector("p");
    document.querySelectorAll("[data-ampliar]").forEach(function (b) {
      b.addEventListener("click", function () {
        var foto = b.querySelector("img");
        img.src = foto.currentSrc || foto.src;
        img.alt = foto.alt;
        legenda.textContent = b.getAttribute("data-ampliar");
        caixa.showModal();
      });
    });
    caixa.querySelector(".lightbox-fechar").addEventListener("click", function () { caixa.close(); });
    caixa.addEventListener("click", function (e) { if (e.target === caixa) caixa.close(); });
  }

  /* Formulário de contacto ----------------------------------------------
     Sem servidor: abre o email do visitante já preenchido.
     Para receber os pedidos directamente, ver README.md (Formspree). */
  var form = document.getElementById("form-contacto");
  if (form && !form.getAttribute("action")) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var assunto = "Pedido de orçamento: " + (d.get("area") || "Geral");
      var corpo =
        "Nome: " + d.get("nome") + "\n" +
        "Empresa / instituição: " + (d.get("empresa") || "-") + "\n" +
        "Telefone: " + d.get("telefone") + "\n" +
        "Email: " + d.get("email") + "\n" +
        "Área: " + (d.get("area") || "-") + "\n\n" +
        d.get("mensagem");
      window.location.href = "mailto:geral@imperio.ao?subject=" +
        encodeURIComponent(assunto) + "&body=" + encodeURIComponent(corpo);
      var estado = form.querySelector(".estado");
      if (estado) estado.textContent = "A abrir o seu programa de email com o pedido preenchido.";
    });
  }
})();
