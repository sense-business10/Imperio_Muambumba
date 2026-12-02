/* IMPÉRIO MUAMBUMBA — login com conta Google (Firebase Authentication)
   Carregado como módulo em todas as páginas. Não faz nada até o
   firebase-config.js estar preenchido. */


const FIREBASE_VERSAO = "10.12.2";
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));

const MENSAGENS = {
  "auth/unauthorized-domain": "Este endereço ainda não está autorizado para login. Tente mais tarde ou contacte-nos.",
  "auth/network-request-failed": "Sem ligação à internet. Verifique a ligação e tente outra vez.",
  "auth/too-many-requests": "Demasiadas tentativas. Aguarde um momento e tente outra vez.",
  "auth/user-disabled": "Esta conta foi desactivada.",
};

function primeiroNome(nome) {
  return (nome || "").trim().split(/\s+/)[0] || "Conta";
}

function mostrarErro(codigo) {
  const el = $(".area-erro");
  if (!el) return;
  el.textContent = MENSAGENS[codigo] || "Não foi possível entrar. Tente outra vez.";
  el.hidden = false;
}

/* Painel da conta no cabeçalho ------------------------------------------ */
function ligarPainelConta() {
  const conta = $(".conta");
  const botao = $(".conta-botao");
  if (!conta || !botao) return;
  const abrir = (sim) => {
    conta.classList.toggle("aberto", sim);
    botao.setAttribute("aria-expanded", sim ? "true" : "false");
  };
  botao.addEventListener("click", (e) => { e.stopPropagation(); abrir(!conta.classList.contains("aberto")); });
  document.addEventListener("click", (e) => { if (!conta.contains(e.target)) abrir(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && conta.classList.contains("aberto")) { abrir(false); botao.focus(); }
  });
}

/* Actualiza a página consoante o utilizador -------------------------------- */
function mostrarUtilizador(user) {
  const dentro = !!user;
  const nome = user ? (user.displayName || user.email) : "";
  const foto = user && user.photoURL;

  // cabeçalho
  const entrar = $(".conta-entrar");
  const botao = $(".conta-botao");
  if (entrar) entrar.hidden = dentro;
  if (botao) botao.hidden = !dentro;
  $$(".conta-nome").forEach((el) => (el.textContent = primeiroNome(nome)));
  $$(".conta-nome-completo").forEach((el) => (el.textContent = nome));
  $$(".conta-email").forEach((el) => (el.textContent = user ? user.email : ""));
  $$(".conta-foto, .perfil-foto").forEach((img) => {
    img.hidden = !foto;
    if (foto) img.src = foto;
  });
  $$(".menu-conta").forEach((el) => (el.hidden = !dentro));
  $$(".menu-entrar").forEach((el) => (el.hidden = dentro));

  // página Área de cliente
  const fora = $("#area-fora");
  const area = $("#area-dentro");
  if (fora && area) {
    fora.hidden = dentro;
    area.hidden = !dentro;
    $$(".perfil-nome").forEach((el) => (el.textContent = nome));
    $$(".perfil-email").forEach((el) => (el.textContent = user ? user.email : ""));
  }

  // blocos de login na página de contacto
  $$("[data-login-fora]").forEach((el) => (el.hidden = dentro));
  $$("[data-login-dentro]").forEach((el) => (el.hidden = !dentro));
  $$(".perfil-nome").forEach((el) => (el.textContent = nome));
  $$(".perfil-email").forEach((el) => (el.textContent = user ? user.email : ""));

  // avisa o resto do site (painel da área de cliente)
  const info = user ? { uid: user.uid, displayName: user.displayName, email: user.email, photoURL: user.photoURL } : null;
  window.__imperioUser = info;
  document.dispatchEvent(new CustomEvent("imperio:sessao", { detail: info }));

  // preenche formulários com os dados da conta
  if (user) {
    const campoNome = $("#nome");
    const campoEmail = $("#email");
    if (campoNome && !campoNome.value) campoNome.value = user.displayName || user.email || "";
    if (campoEmail && !campoEmail.value) campoEmail.value = user.email || "";
  }
}

async function iniciar() {
  // a versão (?v=) evita que o browser use uma cópia antiga da configuração
  const versao = new URL(import.meta.url).search;
  const { firebaseConfig } = await import("./firebase-config.js" + versao);
  const configurado = firebaseConfig && firebaseConfig.apiKey;
  $$("[data-google-bloco]").forEach((el) => (el.hidden = false));

  if (!configurado) {
    // Ainda sem projecto Firebase: o botão mostra um aviso em vez de falhar.
    $$("[data-entrar-google]").forEach((b) => b.addEventListener("click", () => {
      const erro = b.parentElement.querySelector(".area-erro") || $(".area-erro");
      if (erro) {
        erro.textContent = "O início de sessão com Google está a ser activado. Entretanto, pode pedir orçamento sem conta.";
        erro.hidden = false;
      }
    }));
    console.info("[Império] Login com Google por activar: preencha assets/js/firebase-config.js (ver README).");
    return;
  }

  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSAO}`;
  const [{ initializeApp }, fb] = await Promise.all([
    import(`${base}/firebase-app.js`),
    import(`${base}/firebase-auth.js`),
  ]);

  const app = initializeApp(firebaseConfig);
  const auth = fb.getAuth(app);
  auth.languageCode = "pt";
  const fornecedor = new fb.GoogleAuthProvider();
  fornecedor.setCustomParameters({ prompt: "select_account" });

  const conta = $(".conta");
  if (conta) conta.hidden = false;
  ligarPainelConta();

  // Entrar: janela da Google; se o browser bloquear, usa redireccionamento.
  $$("[data-entrar-google]").forEach((b) => {
    b.addEventListener("click", async () => {
      const erro = $(".area-erro");
      if (erro) erro.hidden = true;
      b.disabled = true;
      try {
        await fb.signInWithPopup(auth, fornecedor);
      } catch (e) {
        if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") {
          await fb.signInWithRedirect(auth, fornecedor);
        } else if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
          mostrarErro(e.code);
        }
      } finally {
        b.disabled = false;
      }
    });
  });

  fb.getRedirectResult(auth).catch((e) => mostrarErro(e.code));

  $$(".conta-sair").forEach((b) => b.addEventListener("click", async () => {
    await fb.signOut(auth);
    ["#nome", "#email"].forEach((s) => { const c = $(s); if (c) c.value = ""; });
  }));

  fb.onAuthStateChanged(auth, mostrarUtilizador);
}

iniciar().catch((e) => {
  console.error("[Império] Erro ao iniciar o login:", e);
  $$(".area-erro").forEach((el) => {
    el.textContent = "Não foi possível ligar ao Google agora. Tente mais tarde ou peça orçamento sem conta.";
  });
});
