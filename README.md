<div align="center">

<img src="assets/img/logo-coroa.svg" alt="Coroa Império Muambumba" width="96">

# Império Muambumba — Website institucional

**Paixão pela entrega**

Site oficial da IMPERIO MUAMBUMBA, empresa angolana de serviços integrados que trabalha com clientes em todo o país.

[Ver o site](https://sense-business10.github.io/Imperio_Muambumba/) ·
[Reportar um problema](https://github.com/sense-business10/Imperio_Muambumba/issues)

</div>

---

## Índice

1. [Sobre o projecto](#sobre-o-projecto)
2. [Tecnologias](#tecnologias)
3. [Estrutura de ficheiros](#estrutura-de-ficheiros)
4. [Como funciona](#como-funciona)
5. [Identidade visual](#identidade-visual)
6. [Acessibilidade, desempenho e SEO](#acessibilidade-desempenho-e-seo)
7. [Login com Google](#login-com-google)
8. [Desenvolvimento local](#desenvolvimento-local)
9. [Publicação (GitHub Pages)](#publicação-github-pages)
10. [Domínio próprio](#domínio-próprio)
11. [Editar conteúdos](#editar-conteúdos)
12. [Fluxo de trabalho com Git](#fluxo-de-trabalho-com-git)
13. [Estado do projecto](#estado-do-projecto)

---

## Sobre o projecto

A IMPERIO MUAMBUMBA presta serviços de concepção, fornecimento e execução de projectos para os sectores público, privado, empresarial e institucional. Este site apresenta a empresa, as suas seis áreas de actuação e obras reais executadas em Angola, e serve de canal directo para pedidos de orçamento.

**Objectivos do site**

- Apresentar a empresa de forma institucional e credível.
- Mostrar trabalho real (letreiros, fachadas, placas inaugurais) com fotografias das obras.
- Facilitar o contacto: formulário de orçamento, telefone, email e WhatsApp a um clique.
- Funcionar bem em telemóvel, onde está a maioria dos visitantes.

## Tecnologias

| Camada | Escolha | Porquê |
|---|---|---|
| Estrutura | HTML5 semântico | Simples de manter e lido correctamente por motores de busca e leitores de ecrã |
| Estilos | CSS puro (variáveis, Grid, Flexbox) | Sem dependências nem passos de compilação |
| Interacção | JavaScript puro (ES5+) | Leve; funciona sem bibliotecas externas |
| Tipografia | Google Fonts | Big Shoulders Display e Archivo |
| Alojamento | GitHub Pages | Gratuito, com HTTPS e publicação automática a cada `git push` |

Não há `npm install`, nem build, nem framework. Os ficheiros que estão no repositório são exactamente os que o visitante recebe.

## Estrutura de ficheiros

```
Imperio_Muambumba/
├── index.html              Página inicial
├── empresa.html            Apresentação, historial, missão/visão/valores, compromisso
├── servicos.html           Seis áreas de actuação (âncoras: #urbanismo, #fachadas, #branding,
│                           #eventos, #academia, #servicos)
├── obras.html              Obras: reclames, sinalética e placas de inauguração
├── eventos.html            Eventos: EXPO DUNDO e stands de exposição
├── expo-jovem.html         Página "brevemente" da EXPO JOVEM (destino do botão do cabeçalho)
├── contacto.html           Formulário de orçamento, contactos e mapa
├── area-cliente.html       Área de cliente com login Google (não indexada)
├── assets/
│   ├── css/style.css       Folha de estilos única (tokens no topo, em :root)
│   ├── js/main.js          Interacções do site
│   ├── js/auth.js          Login com conta Google (Firebase Authentication)
│   ├── js/firebase-config.js  Chaves do projecto Firebase (preencher)
│   └── img/                Fotografias das obras, colagem do portfólio e logótipo (SVG)
├── .nojekyll               Indica ao GitHub Pages para servir os ficheiros tal como estão
├── .gitignore
└── README.md
```

## Como funciona

### Páginas

| Página | Conteúdo principal |
|---|---|
| **Início** | Hero com fotografias das obras em ecrã inteiro; missão, visão e valores; serviços; processo de trabalho; obras recentes; EXPO DUNDO; instituições onde a empresa trabalhou |
| **Empresa** | Apresentação institucional, breve historial, missão/visão/valores e compromisso |
| **Serviços** | As seis áreas, cada uma com a lista de serviços e, quando existe, uma fotografia |
| **Obras** | Galeria filtrável por tipo de trabalho, com ampliação das fotografias |
| **Contacto** | Formulário de orçamento, telefones, email, morada e mapa do Dundo |

Todas as páginas partilham o mesmo cabeçalho (faixa de contactos + menu fixo), a chamada para acção com o slogan "Paixão pela entrega" e o rodapé com o catálogo *Nossos trabalhos*.

### Componentes interactivos (`assets/js/main.js`)

| Componente | O que faz |
|---|---|
| **Altura do hero** | Mede o cabeçalho e guarda-o em `--topo-altura`, para o hero ocupar exactamente o ecrã |
| **Menu móvel** | Abaixo de 920 px o menu recolhe num botão; fecha com `Esc` ou ao escolher um link |
| **Hero** | Fotografias das obras em ecrã inteiro, que mudam sozinhas a cada 6,5 s |
| **Secções de obras** | Barra fixa com *Reclames e letreiros*, *Sinalética* e *Placas de inauguração*; destaca a secção que está no ecrã |
| **Lightbox** | Amplia a fotografia com `<dialog>` nativo; fecha com `Esc`, botão ou clique fora |
| **Formulário** | Valida os campos e abre o pedido já escrito no **WhatsApp** ou no **email** (ver [Formulário](#formulário-de-contacto)) |
| **Ano do rodapé** | Actualiza o ano automaticamente |

### Animações

A página abre com uma única sequência coordenada:

1. A colagem do portfólio abre em círculo a partir da direita (`clip-path`).
2. As letras "IMPÉRIO MUAMBUMBA" acendem como um reclame luminoso.
3. Uma linha laranja desenha-se ao longo do arco (`stroke-dashoffset`).
4. Entra o cartão de obras em destaque.

Depois disso, só um zoom muito lento na colagem. Quem tem a opção *reduzir movimento* activa no sistema vê tudo já montado, sem animação (`prefers-reduced-motion`).

### Formulário de contacto

Por defeito o site não precisa de servidor. O visitante escolhe **Enviar por WhatsApp** (abre a conversa com o número +244 923 568 674 e a mensagem já escrita) ou **Enviar por email** (abre o email para geral@imperio.ao). Só são obrigatórios o nome, o telefone e a descrição.

Para receber os pedidos directamente:

1. Crie um formulário gratuito em [formspree.io](https://formspree.io).
2. Em `contacto.html`, acrescente ao `<form id="form-contacto">`:
   ```html
   action="https://formspree.io/f/SEU_ID" method="POST"
   ```
3. O `main.js` detecta o `action` e deixa o envio seguir normalmente.

## Identidade visual

O design parte do próprio trabalho da empresa (fachadas em ACM e sinalética) e da coroa facetada do logótipo.

| Elemento | Tratamento |
|---|---|
| Painel ACM | Fundos com juntas de painel de alumínio composto (`.acm`) |
| Letreiro | Nome da marca em letras 3D que acendem a laranja (`.letreiro`) |
| Canto facetado | Fotografias com um canto cortado em diagonal, como as facetas da coroa (`.corte`) |
| Colagem em arco | Capa do portfólio recortada em arco, como no PDF institucional |

### Cores (`:root` em `style.css`)

| Variável | Hex | Uso |
|---|---|---|
| `--laranja` | `#EF7D00` | Cor da marca, botões principais, ícones |
| `--aluminio` | `#DCDEDF` | Fundo "painel ACM" |
| `--aluminio-claro` | `#F4F5F5` | Fundo geral |
| `--grafite` | `#25282C` | Texto e faixas escuras |
| `--laterite` | `#5A2310` | Terra vermelha da Lunda, chamada para contacto |

### Tipografia

- **Big Shoulders Display** (500–900): títulos, letreiro e números. Condensada, com carácter de sinalética.
- **Archivo** (400–700): texto corrido, menus e formulários.

### Pontos de quebra

| Largura | Comportamento |
|---|---|
| > 1060 px | Layout completo (obras em 4 colunas, rodapé em 4 colunas) |
| ≤ 1060 px | Grelhas em 2–3 colunas |
| ≤ 920 px | Menu recolhe em botão |
| ≤ 860 px | Hero passa a colagem por cima e texto por baixo; secções numa coluna |
| ≤ 600 px | Tudo numa coluna; botão de WhatsApp só com ícone |

Em ecrãs de portátil baixos (≤ 820 px de altura), o hero mostra só o primeiro parágrafo de cada bloco, para caber inteiro no ecrã.

## Acessibilidade, desempenho e SEO

**Acessibilidade**
- HTML semântico (`header`, `nav`, `main`, `section`, `footer`) e hierarquia de títulos coerente.
- Link "Saltar para o conteúdo" e foco visível em laranja em todos os elementos interactivos.
- Botões e links com área de toque ≥ 44 px; `aria-expanded`, `aria-pressed` e `aria-current` actualizados por JS.
- Todas as fotografias com texto alternativo descritivo.
- Contraste de texto dentro das recomendações WCAG AA.

**Desempenho**
- Sem frameworks: uma folha de estilos e um script com `defer`.
- Fotografias redimensionadas para web (≤ 1400 px) e carregadas com `loading="lazy"` abaixo da dobra.
- Colagem em WebP com transparência.

**SEO**
- `title` e `meta description` próprios em cada página.
- Etiquetas Open Graph para partilha em WhatsApp, Facebook e LinkedIn.
- `lang="pt-AO"` em todas as páginas.

## Login com Google

Os visitantes podem entrar com a conta Google para pedir orçamentos com o nome e o email já preenchidos. O login usa o **Firebase Authentication** (gratuito, da Google), que funciona num site estático como o GitHub Pages.

**Como funciona**

| Onde | O que acontece |
|---|---|
| Cabeçalho | Botão **Entrar**; depois do login mostra a fotografia e o primeiro nome, com menu *Área de cliente* / *Terminar sessão* |
| `area-cliente.html` | Botão oficial **Continuar com Google**; depois do login mostra o perfil e um pedido de orçamento já preenchido |
| `contacto.html` | Nome e email preenchidos automaticamente para quem tem sessão iniciada |
| Telemóvel | Link *Área de cliente* dentro do menu |

O login abre uma janela da Google; se o browser a bloquear (comum em telemóveis), passa automaticamente para redireccionamento. A sessão fica guardada no dispositivo até a pessoa a terminar.

**Activar (uma única vez)**

1. Abra [console.firebase.google.com](https://console.firebase.google.com) e crie um projecto (ex.: `imperio-muambumba`). O Google Analytics pode ficar desligado.
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**. Escolha o email de suporte e guarde.
3. **Authentication → Settings → Authorized domains → Add domain** e acrescente:
   - `sense-business10.github.io`
   - `www.imperiolnorte.co.ao` (quando o domínio estiver activo)
   - `localhost` já vem incluído, para testes no Live Server.
4. **Project settings (engrenagem) → Your apps → Web (`</>`)**, registe a app e copie o objecto `firebaseConfig`.
5. Cole os valores em `assets/js/firebase-config.js`:
   ```js
   export const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "imperio-muambumba.firebaseapp.com",
     projectId: "imperio-muambumba",
     appId: "1:123456789:web:abc123"
   };
   ```
6. `git add . && git commit -m "Login: configuração Firebase" && git push`

Enquanto o `apiKey` estiver vazio, o site funciona normalmente: o botão **Entrar** não aparece e a Área de cliente mostra uma mensagem de "disponível em breve".

**Segurança**

- Os valores do `firebaseConfig` **não são secretos**: identificam o projecto e é normal estarem no código público. A protecção vem da lista de domínios autorizados (passo 3).
- O site recebe apenas o nome, o email e a fotografia de perfil. Nenhuma palavra-passe passa pelo site.
- A lista de pessoas que entraram está em **Authentication → Users**, na consola do Firebase.

> O login precisa de um servidor (Live Server, `npx serve` ou GitHub Pages). Abrir o `index.html` com duplo clique não carrega o login, mas o resto do site funciona.

## Desenvolvimento local

Abra a pasta no Cursor (ou VS Code) e use uma destas opções:

```bash
# Opção 1: extensão Live Server -> botão "Go Live" com o index.html aberto

# Opção 2: Node
npx serve .

# Opção 3: Python
python3 -m http.server 8000
# abrir http://localhost:8000
```

Abrir o `index.html` com duplo clique também funciona, mas um servidor local reproduz melhor o comportamento online.

## Publicação (GitHub Pages)

O site é publicado automaticamente pelo GitHub Pages a partir do ramo `main`.

**Configuração (uma única vez)**

1. No GitHub: **Settings → Pages**.
2. Em *Build and deployment*: Source **Deploy from a branch**, Branch **`main`**, pasta **`/ (root)`** → **Save**.
3. Após 1–2 minutos o site fica disponível em
   **https://sense-business10.github.io/Imperio_Muambumba/**

**Actualizações:** cada `git push` para `main` publica a nova versão automaticamente.

## Domínio próprio

Para servir o site em `www.imperiolnorte.co.ao`:

1. Crie na raiz do projecto um ficheiro `CNAME` contendo apenas:
   ```
   www.imperiolnorte.co.ao
   ```
2. No painel DNS do domínio:

   | Tipo | Nome | Valor |
   |---|---|---|
   | CNAME | `www` | `sense-business10.github.io` |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

3. Em **Settings → Pages → Custom domain**, introduza o domínio e active **Enforce HTTPS** quando ficar disponível.

> Confirme os endereços actuais na [documentação do GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Editar conteúdos

| Quero… | Onde |
|---|---|
| Alterar textos | Directamente no `.html` da página |
| Mudar cores ou tipos de letra | Variáveis em `:root`, no topo de `assets/css/style.css` |
| Alterar contactos | Cabeçalho, rodapé e `contacto.html` de **todas** as páginas (estão repetidos em cada uma) |
| Mudar o número do WhatsApp | Link `wa.me/244923568674` no fim de cada página |
| Adicionar uma obra | Ver abaixo |

**Adicionar uma obra**

A página Obras tem três secções: **Reclames e letreiros**, **Sinalética** e **Placas de inauguração**. Os eventos (EXPO DUNDO e stands) têm página própria, `eventos.html`. A página inicial mostra um cartão por secção.

1. Coloque a fotografia em `assets/img/` (JPG, até 1400 px de largura).
2. Em `obras.html`, dentro da secção certa (`id="reclames"`, `id="sinaletica"`, `id="placas"`; para eventos, use `eventos.html`), copie um bloco `<figure class="obra">` e altere a imagem, o texto alternativo, o título e a descrição.
3. Actualize o número de trabalhos na barra de secções, no topo da página Obras, e no cartão da página inicial.

Na secção Placas, a primeira placa aparece em destaque (maior).

**Logótipos dos clientes ("Onde já trabalhámos")**

Os logótipos ficam em `assets/img/logos/`. Enquanto um cliente não tem logótipo, o site mostra as iniciais. Para pôr o logótipo:

1. Guarde o ficheiro em PNG (fundo transparente ou branco, até 400 px) com o nome indicado:

   | Cliente | Ficheiro |
   |---|---|
   | Fábrica de Oxigénio da Lunda Norte | `fabrica-oxigenio.png` |

2. Em `index.html`, na secção "Onde já trabalhámos", troque `<span class="cliente-inicial" …>…</span>` desse cliente por `<img src="assets/img/logos/NOME.png" alt="Logótipo NOME" loading="lazy">`.

**Botão EXPO JOVEM (cabeçalho)**

O botão com o logótipo da EXPO JOVEM aparece no cabeçalho de todas as páginas e abre, por agora, `expo-jovem.html` (página "brevemente"). Quando o site da EXPO JOVEM estiver online, troque em **todas as páginas** `href="expo-jovem.html"` (no `<a class="expo-jovem-btn">`) pelo endereço do novo site, por exemplo:

```html
<a class="expo-jovem-btn" href="https://expojovem.ao" target="_blank" rel="noopener" …>
```

No Cursor: *Edit → Replace in Files* (Cmd + Shift + H), procure `href="expo-jovem.html"` e substitua em todos os ficheiros.

**Números do hero**

O painel de números do hero mostra as áreas de actuação, os clientes e os trabalhos do portfólio. Para usar outros números (ano de fundação, províncias, projectos concluídos), edite o bloco `<dl class="hero-numeros">` em `index.html`.

## Fluxo de trabalho com Git

```bash
git pull                         # trazer as últimas alterações
# ... editar ficheiros ...
git add .
git commit -m "Obras: adiciona letreiro do Hospital Municipal"
git push                         # publica automaticamente no GitHub Pages
```

**Mensagens de commit:** começar pela área alterada (`Hero:`, `Obras:`, `Contacto:`, `Estilos:`), seguida de uma descrição curta no presente.

Para alterações grandes, trabalhe num ramo próprio (`git checkout -b nova-pagina`) e junte-o a `main` com um *pull request*.

## Estado do projecto

**Concluído**
- [x] Cinco páginas responsivas (Início, Empresa, Serviços, Obras, Contacto)
- [x] Hero do tamanho do ecrã, com colagem do portfólio animada
- [x] Missão, visão e valores
- [x] Obras por secções: reclames, sinalética e placas de inauguração
- [x] Formulário de orçamento e botão de WhatsApp
- [x] Catálogo *Nossos trabalhos* no rodapé
- [x] Login com conta Google e Área de cliente (falta preencher `firebase-config.js`)

**A confirmar antes do lançamento oficial**
- [ ] Email oficial: `geral@imperio.ao` (o portfólio usa `imperiomuambumba123@gmail.com`)
- [ ] Domínio: `www.imperiolnorte.co.ao`
- [ ] Números de telefone activos
- [ ] Fotografias da EXPO DUNDO

**Próximos passos sugeridos**
- [ ] Ligar o formulário ao Formspree
- [ ] Configurar o domínio próprio
- [ ] Acrescentar Web design e Impressão digital às áreas de actuação
- [ ] Google Search Console e Google Business Profile (Dundo)

---

<div align="center">

© IMPERIO MUAMBUMBA · Dundo, Lunda-Norte, Angola · <a href="mailto:geral@imperio.ao">geral@imperio.ao</a> · +244 923 568 674

Todos os direitos reservados. O conteúdo, as fotografias e a marca pertencem à IMPERIO MUAMBUMBA.

</div>
