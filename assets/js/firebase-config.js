/* ==========================================================================
   Configuração do Firebase (login com Google)
   --------------------------------------------------------------------------
   1. Crie um projecto em https://console.firebase.google.com
   2. Authentication → Sign-in method → active "Google".
   3. Authentication → Settings → Authorized domains → acrescente o domínio
      do site (ex.: sense-business10.github.io e www.imperiolnorte.co.ao).
   4. Project settings → Your apps → Web app (</>) → copie o objecto
      firebaseConfig e cole os valores abaixo.

   Estes valores NÃO são secretos: identificam o projecto e podem estar no
   código público. A segurança vem dos domínios autorizados no passo 3.

   Enquanto apiKey estiver vazio, o botão "Entrar" não aparece no site e a
   página Área de cliente mostra uma mensagem de "disponível em breve".
   ========================================================================== */

export const firebaseConfig = {
  apiKey: "AIzaSyB0KHCqZt6g7jTKJqw8EruYIepffQwyXa4",
  authDomain: "imperio-muambumba.firebaseapp.com",
  projectId: "imperio-muambumba",
  appId: "1:341227871123:web:d92bc137a6e61d88a32666"
};
