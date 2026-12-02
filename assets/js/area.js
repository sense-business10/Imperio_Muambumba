/* IMPÉRIO MUAMBUMBA — painel da Área de cliente
   Separadores (Início, Novo pedido, Os meus pedidos, Os meus dados),
   histórico de pedidos e dados guardados por conta, neste dispositivo. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

let utilizador = null;
const chave = (tipo) => `imperio:${tipo}:${utilizador ? utilizador.uid : "anonimo"}`;

function ler(tipo, padrao) {
  try { return JSON.parse(localStorage.getItem(chave(tipo))) ?? padrao; } catch { return padrao; }
}
function gravar(tipo, valor) {
  try { localStorage.setItem(chave(tipo), JSON.stringify(valor)); } catch { /* armazenamento indisponível */ }
}

/* Separadores ------------------------------------------------------------ */
function abrir(nome, focar = true) {
  $$(".painel-sec").forEach((s) => (s.hidden = s.dataset.sec !== nome));
  $$(".painel-nav [data-painel]").forEach((b) =>
    b.dataset.painel === nome ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if (history.replaceState) history.replaceState(null, "", nome === "inicio" ? location.pathname : `#${nome}`);
  if (focar) {
    const t = $(`.painel-sec[data-sec="${nome}"] .painel-titulo`);
    if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    const topo = $(".painel");
    if (topo && topo.getBoundingClientRect().top < 0) topo.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
$$("[data-painel]").forEach((b) => b.addEventListener("click", () => abrir(b.dataset.painel)));
document.addEventListener("click", (e) => {
  const alvo = e.target.closest("[data-ir]");
  if (alvo) abrir(alvo.dataset.ir);
});

/* Pedidos ---------------------------------------------------------------- */
const fmtData = (iso) => new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });
const ICONE_VIA = { whatsapp: "WhatsApp", email: "Email" };

function itemPedido(p) {
  const li = document.createElement("li");
  li.className = "pedido-item";
  const cab = document.createElement("div");
  cab.className = "pedido-cab";
  const tit = document.createElement("strong");
  tit.textContent = p.area || "Pedido de orçamento";
  const meta = document.createElement("span");
  meta.textContent = `${fmtData(p.data)} · enviado por ${ICONE_VIA[p.via] || p.via}`;
  cab.append(tit, meta);
  const desc = document.createElement("p");
  desc.textContent = p.mensagem;
  const estado = document.createElement("span");
  estado.className = "pedido-estado";
  estado.textContent = "Enviado";
  const reenviar = document.createElement("button");
  reenviar.type = "button";
  reenviar.className = "btn-texto";
  reenviar.textContent = "Reenviar";
  reenviar.addEventListener("click", () => {
    const texto = `Pedido de orçamento (reenvio)\n\nNome: ${p.nome}\nTelefone: ${p.telefone}${p.email ? `\nEmail: ${p.email}` : ""}${p.area ? `\nTipo de trabalho: ${p.area}` : ""}\n\n${p.mensagem}`;
    if (p.via === "email") location.href = `mailto:geral@imperio.ao?subject=${encodeURIComponent("Pedido de orçamento (reenvio)")}&body=${encodeURIComponent(texto)}`;
    else window.open(`https://wa.me/244923568674?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });
  const rod = document.createElement("div");
  rod.className = "pedido-rod";
  rod.append(estado, reenviar);
  li.append(cab, desc, rod);
  return li;
}

function vazio(texto) {
  const li = document.createElement("li");
  li.className = "pedido-vazio";
  const p = document.createElement("p");
  p.textContent = texto;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn btn-primario";
  b.dataset.ir = "novo";
  b.textContent = "Fazer o primeiro pedido";
  li.append(p, b);
  return li;
}

function mostrarPedidos() {
  const pedidos = ler("pedidos", []);
  const n = pedidos.length;
  $$("[data-contador]").forEach((el) => { el.textContent = n; el.hidden = n === 0; });
  $$("[data-resumo-pedidos]").forEach((el) => {
    el.textContent = n === 0 ? "Ainda não fez pedidos" : `${n} ${n === 1 ? "pedido enviado" : "pedidos enviados"}`;
  });
  const recentes = $("[data-lista-recentes]");
  const todos = $("[data-lista-todos]");
  if (recentes) recentes.replaceChildren(...(n ? pedidos.slice(0, 3).map(itemPedido) : [vazio("Ainda não fez nenhum pedido.")]));
  if (todos) todos.replaceChildren(...(n ? pedidos.map(itemPedido) : [vazio("Os pedidos que enviar aparecem aqui.")]));
}

/* Guardar o pedido depois de o enviar (o envio em si é feito pelo main.js) */
const form = $("#form-contacto");
if (form) {
  form.addEventListener("submit", (e) => {
    if (!form.checkValidity()) return;
    const d = new FormData(form);
    const via = (e.submitter && e.submitter.dataset.envio) || "whatsapp";
    const pedidos = ler("pedidos", []);
    pedidos.unshift({
      data: new Date().toISOString(), via,
      area: d.get("area") || "", mensagem: d.get("mensagem") || "",
      nome: d.get("nome") || "", telefone: d.get("telefone") || "",
      email: d.get("email") || "", empresa: d.get("empresa") || "",
    });
    gravar("pedidos", pedidos.slice(0, 50));
    // guarda telefone e empresa para a próxima vez
    const dados = ler("dados", {});
    const novos = { ...dados, telefone: d.get("telefone") || dados.telefone || "", empresa: d.get("empresa") || dados.empresa || "" };
    gravar("dados", novos);
    ["telefone", "empresa"].forEach((k) => { const g = $(`#d-${k}`); if (g) g.value = novos[k]; });
    mostrarPedidos();
    setTimeout(() => {
      form.querySelector("#mensagem").value = "";
      $$('input[name="area"]', form).forEach((r) => (r.checked = false));
      const est = form.querySelector(".estado");
      if (est) est.textContent += " O pedido ficou guardado em «Os meus pedidos».";
    }, 300);
  });
}

/* Os meus dados ------------------------------------------------------------ */
function preencherDados() {
  const dados = ler("dados", {});
  ["telefone", "empresa"].forEach((k) => {
    const f = $(`#form-contacto [name="${k}"]`);
    if (f && !f.value) f.value = dados[k] || "";
    const g = $(`#d-${k}`);
    if (g) g.value = dados[k] || "";
  });
}
const formDados = $("#form-dados");
if (formDados) {
  formDados.addEventListener("submit", (e) => {
    e.preventDefault();
    gravar("dados", { telefone: $("#d-telefone").value.trim(), empresa: $("#d-empresa").value.trim() });
    ["telefone", "empresa"].forEach((k) => { const f = $(`#form-contacto [name="${k}"]`); if (f) f.value = $(`#d-${k}`).value.trim(); });
    const est = formDados.querySelector(".estado");
    if (est) { est.textContent = "Dados guardados."; setTimeout(() => (est.textContent = ""), 3000); }
  });
}

/* Sessão (vem do auth.js) ---------------------------------------------- */
function aplicarSessao(user) {
  utilizador = user;
  if (!user) return;
  const nome = user.displayName || user.email || "";
  const ini = nome.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  $$(".avatar-iniciais").forEach((el) => (el.textContent = ini || "?"));
  $$(".avatar").forEach((el) => el.classList.toggle("com-foto", !!user.photoURL));
  $$(".perfil-nome-campo").forEach((el) => (el.value = nome));
  $$(".perfil-email-campo").forEach((el) => (el.value = user.email || ""));
  preencherDados();
  mostrarPedidos();
  const inicial = (location.hash || "").replace("#", "");
  abrir(["novo", "pedidos", "dados"].includes(inicial) ? inicial : "inicio", false);
}
document.addEventListener("imperio:sessao", (e) => aplicarSessao(e.detail));
if (window.__imperioUser) aplicarSessao(window.__imperioUser);
