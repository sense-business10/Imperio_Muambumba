/* IMPÉRIO MUAMBUMBA — interacções do site (sem dependências) */
(function () {
  "use strict";

  /* Altura real do cabeçalho, para o hero ocupar exactamente o ecrã ---- */
  var topo = document.querySelector(".topo");
  function medirTopo() { if (topo) document.documentElement.style.setProperty("--topo-altura", topo.offsetHeight + "px"); }
  medirTopo();
  window.addEventListener("resize", medirTopo);

  /* Cabeçalho ganha fundo ao fazer scroll ------------------------------- */
  if (topo) {
    var marcarTopo = function () { topo.classList.toggle("solido", window.scrollY > 24); };
    marcarTopo();
    window.addEventListener("scroll", marcarTopo, { passive: true });
  }


  /* Contactos no cabeçalho ---------------------------------------------- */
  var contactos = document.querySelector(".contactos");
  if (contactos) {
    var cBotao = contactos.querySelector(".menu-contactos");
    var abrirContactos = function (abrir) {
      contactos.classList.toggle("aberto", abrir);
      cBotao.setAttribute("aria-expanded", abrir ? "true" : "false");
    };
    cBotao.addEventListener("click", function (e) {
      e.stopPropagation();
      abrirContactos(!contactos.classList.contains("aberto"));
    });
    document.addEventListener("click", function (e) {
      if (!contactos.contains(e.target)) abrirContactos(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contactos.classList.contains("aberto")) { abrirContactos(false); cBotao.focus(); }
    });
    contactos.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !contactos.contains(e.relatedTarget)) abrirContactos(false);
    });
  }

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

  /* Catálogo do rodapé: fechado em telemóvel, aberto em ecrãs maiores ---- */
  var catalogo = document.querySelectorAll(".trabalho");
  var ecraPequeno = window.matchMedia("(max-width: 600px)");
  function ajustarCatalogo() {
    catalogo.forEach(function (d) { d.open = !ecraPequeno.matches; });
  }
  ajustarCatalogo();
  if (ecraPequeno.addEventListener) ecraPequeno.addEventListener("change", ajustarCatalogo);

  /* Ano no rodapé -------------------------------------------------------- */
  document.querySelectorAll("[data-ano]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });


  /* Hero: fotografias das obras mudam sozinhas ------------------------- */
  var hero = document.querySelector(".hero-foto-full");
  if (hero) {
    var heroSlides = hero.querySelectorAll(".slide");
    var heroAtual = 0, heroTimer = null, HERO_TEMPO = 6500;
    var heroSemMov = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function heroMostrar(i) {
      heroSlides[heroAtual].classList.remove("ativo");
      heroAtual = (i + heroSlides.length) % heroSlides.length;
      heroSlides[heroAtual].classList.add("ativo");
    }
    function heroIniciar() {
      clearInterval(heroTimer);
      heroTimer = setInterval(function () { heroMostrar(heroAtual + 1); }, HERO_TEMPO);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearInterval(heroTimer); else if (!heroSemMov) heroIniciar();
    });
    window.addEventListener("load", function () {
      heroSlides.forEach(function (s) { s.querySelector("img").loading = "eager"; });
    });
    if (!heroSemMov && heroSlides.length > 1) heroIniciar();
  }

  /* Animações ao fazer scroll ------------------------------------------- */
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revelar = document.querySelectorAll("[data-revelar]");
  var mvvItens = document.querySelectorAll(".mvv-item");

  if (reduzir || !("IntersectionObserver" in window)) {
    revelar.forEach(function (el) { el.classList.add("visivel"); });
    mvvItens.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    // Elementos genéricos: aparecem um de cada vez ao entrar no ecrã
    var obs = new IntersectionObserver(function (entradas) {
      var visiveis = entradas.filter(function (e) { return e.isIntersecting; });
      visiveis.forEach(function (e, i) {
        e.target.style.setProperty("--atraso", (i * 140) + "ms");
        e.target.classList.add("visivel");
        obs.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    revelar.forEach(function (el) { obs.observe(el); });

    // Missão, visão e valores: aparecem uma de cada vez quando a secção entra no ecrã
    var mvvGrelha = document.querySelector(".mvv-grelha");
    if (mvvGrelha) {
      var obsMvv = new IntersectionObserver(function (entradas) {
        if (!entradas[0].isIntersecting) return;
        mvvItens.forEach(function (el, i) { setTimeout(function () { el.classList.add("visivel"); }, i * 350); });
        obsMvv.disconnect();
      }, { threshold: 0.3 });
      obsMvv.observe(mvvGrelha);
    }
  }

  /* Obras: destaca a secção visível na barra de navegação ---------------- */
  var navLinks = document.querySelectorAll(".seccoes-nav a");
  if (navLinks.length && "IntersectionObserver" in window) {
    var obsSec = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("ativa", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".obras-seccao").forEach(function (s) { obsSec.observe(s); });
  }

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

  /* Formulário de pedido --------------------------------------------------
     Sem servidor: o pedido abre já escrito no WhatsApp ou no email do
     visitante. Para receber os pedidos directamente, ver README.md. */
  var form = document.getElementById("form-contacto");
  if (form && !form.getAttribute("action")) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var estado = form.querySelector(".estado");
      if (!form.checkValidity()) {
        form.reportValidity();
        var invalido = form.querySelector(":invalid");
        if (invalido) invalido.focus();
        return;
      }
      var via = (e.submitter && e.submitter.getAttribute("data-envio")) || "whatsapp";
      var d = new FormData(form);
      var dados = [
        "Nome: " + (d.get("nome") || ""),
        d.get("empresa") ? "Empresa / instituição: " + d.get("empresa") : "",
        "Telefone: " + (d.get("telefone") || ""),
        d.get("email") ? "Email: " + d.get("email") : "",
        d.get("area") ? "Tipo de trabalho: " + d.get("area") : ""
      ].filter(Boolean);
      var texto = "Pedido de orçamento\n\n" + dados.join("\n") + "\n\n" + (d.get("mensagem") || "");
      if (via === "email") {
        window.location.href = "mailto:geral@imperio.ao?subject=" +
          encodeURIComponent("Pedido de orçamento" + (d.get("area") ? ": " + d.get("area") : "")) +
          "&body=" + encodeURIComponent(texto);
        if (estado) estado.textContent = "O pedido abriu no seu email. Confirme e carregue em enviar.";
      } else {
        window.open("https://wa.me/244923568674?text=" + encodeURIComponent(texto), "_blank", "noopener");
        if (estado) estado.textContent = "O pedido abriu no WhatsApp. Confirme e carregue em enviar.";
      }
    });
  }
})();
