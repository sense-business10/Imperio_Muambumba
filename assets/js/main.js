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

  /* Menu em telemóvel ----------------------------------------------------
     Ocupa o ecrã; enquanto está aberto, só o menu funciona: a página por
     trás deixa de fazer scroll e de receber cliques ou foco (inert). */
  var botao = document.querySelector(".menu-botao");
  var menu = document.getElementById("menu-principal");
  var raiz = document.documentElement;
  function definirFundoInerte(sim) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.classList.contains("topo") || el.tagName === "SCRIPT") return;
      if (sim) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  }
  function abrirMenu(sim) {
    if (!menu || !botao) return;
    menu.classList.toggle("aberto", sim);
    raiz.classList.toggle("menu-aberto", sim);
    raiz.classList.toggle("bloqueado", sim);
    botao.setAttribute("aria-expanded", sim ? "true" : "false");
    botao.setAttribute("aria-label", sim ? "Fechar menu" : "Abrir menu");
    definirFundoInerte(sim);
    if (sim) { var primeiro = menu.querySelector("a"); if (primeiro) primeiro.focus({ preventScroll: true }); }
  }
  if (botao && menu) {
    botao.addEventListener("click", function () { abrirMenu(!menu.classList.contains("aberto")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) abrirMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aberto")) { abrirMenu(false); botao.focus(); }
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) { if (m.matches) abrirMenu(false); });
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


  /* Hero: fotografias mudam sozinhas; setas e pontos para escolher ------ */
  var hero = document.querySelector(".hero-foto-full");
  if (hero) {
    var heroSlides = hero.querySelectorAll(".slide");
    var heroPontos = hero.querySelectorAll(".hc-ponto");
    var heroAtual = 0, heroTimer = null, HERO_TEMPO = 6500;
    var heroSemMov = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function heroMostrar(i) {
      heroSlides[heroAtual].classList.remove("ativo");
      if (heroPontos[heroAtual]) heroPontos[heroAtual].removeAttribute("aria-current");
      heroAtual = (i + heroSlides.length) % heroSlides.length;
      heroSlides[heroAtual].classList.add("ativo");
      if (heroPontos[heroAtual]) heroPontos[heroAtual].setAttribute("aria-current", "true");
    }
    function heroIniciar() {
      clearInterval(heroTimer);
      if (!heroSemMov && heroSlides.length > 1) heroTimer = setInterval(function () { heroMostrar(heroAtual + 1); }, HERO_TEMPO);
    }
    function heroIr(i) { heroMostrar(i); heroIniciar(); }
    heroPontos.forEach(function (p, i) { p.addEventListener("click", function () { heroIr(i); }); });
    var hAnt = hero.querySelector(".hc-ant"), hSeg = hero.querySelector(".hc-seg");
    if (hAnt) hAnt.addEventListener("click", function () { heroIr(heroAtual - 1); });
    if (hSeg) hSeg.addEventListener("click", function () { heroIr(heroAtual + 1); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearInterval(heroTimer); else heroIniciar();
    });
    window.addEventListener("load", function () {
      heroSlides.forEach(function (s) { s.querySelector("img").loading = "eager"; });
    });
    heroMostrar(0);
    heroIniciar();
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

  /* Visor de fotografias ------------------------------------------------
     Mostra apenas a fotografia em que se clicou. Fecha com Esc, botão ou
     clique fora; a página por trás fica parada e o foco volta à foto. */
  var visor = document.getElementById("lightbox");
  var gatilhos = document.querySelectorAll("[data-ampliar]");
  if (visor && typeof visor.showModal === "function" && gatilhos.length) {
    var vImg = visor.querySelector(".visor-img");
    var vTit = visor.querySelector(".visor-legenda strong");
    var vSub = visor.querySelector(".visor-legenda span");
    var origem = null;
    gatilhos.forEach(function (b) {
      b.addEventListener("click", function () {
        var fig = b.closest("figure");
        var foto = b.querySelector("img");
        origem = b;
        vImg.src = foto.currentSrc || foto.src;
        vImg.alt = foto.alt;
        vTit.textContent = fig && fig.querySelector("figcaption strong") ? fig.querySelector("figcaption strong").textContent : "";
        vSub.textContent = fig && fig.querySelector("figcaption span") ? fig.querySelector("figcaption span").textContent : "";
        raiz.classList.add("bloqueado");
        visor.showModal();
      });
    });
    visor.querySelector(".visor-fechar").addEventListener("click", function () { visor.close(); });
    visor.addEventListener("click", function (e) {
      if (e.target === visor || e.target.classList.contains("visor-palco")) visor.close();
    });
    visor.addEventListener("close", function () {
      raiz.classList.remove("bloqueado");
      vImg.removeAttribute("src");
      if (origem) origem.focus({ preventScroll: true });
    });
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
