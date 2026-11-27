<div align="center">

<img src="assets/img/logo-coroa.svg" alt="Coroa Império Muambumba" width="96">

# Império Muambumba — Website institucional

**Um contacto, uma solução.**

Site oficial da IMPERIO MUAMBUMBA, empresa angolana de serviços integrados com sede no Dundo, Lunda-Norte.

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
7. [Desenvolvimento local](#desenvolvimento-local)
8. [Publicação (GitHub Pages)](#publicação-github-pages)
9. [Domínio próprio](#domínio-próprio)
10. [Editar conteúdos](#editar-conteúdos)
11. [Fluxo de trabalho com Git](#fluxo-de-trabalho-com-git)
12. [Estado do projecto](#estado-do-projecto)

---

## Sobre o projecto

A IMPERIO MUAMBUMBA presta serviços de concepção, fornecimento e execução de projectos para os sectores público, privado, empresarial e institucional. Este site apresenta a empresa, as suas seis áreas de actuação e obras reais executadas na Lunda-Norte, e serve de canal directo para pedidos de orçamento.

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
├── obras.html              Galeria de obras com filtro e ampliação
├── contacto.html           Formulário de orçamento, contactos e mapa
├── assets/
│   ├── css/style.css       Folha de estilos única (tokens no topo, em :root)
│   ├── js/main.js          Todas as interacções do site
│   └── img/                Fotografias das obras, colagem do portfólio e logótipo (SVG)
├── .nojekyll               Indica ao GitHub Pages para servir os ficheiros tal como estão
├── .gitignore
└── README.md
```

## Como funciona

### Páginas

| Página | Conteúdo principal |
|---|---|
| **Início** | Hero com o letreiro da marca e a colagem do portfólio; missão, visão e valores; serviços; processo de trabalho; obras recentes; EXPO DUNDO; instituições onde a empresa trabalhou |
| **Empresa** | Apresentação institucional, breve historial, missão/visão/valores e compromisso |
| **Serviços** | As seis áreas, cada uma com a lista de serviços e, quando existe, uma fotografia |
| **Obras** | Galeria filtrável por tipo de trabalho, com ampliação das fotografias |
| **Contacto** | Formulário de orçamento, telefones, email, morada e mapa do Dundo |

Todas as páginas partilham o mesmo cabeçalho (faixa de contactos + menu fixo), a chamada para acção "Um contacto, uma solução." e o rodapé com o catálogo *Nossos trabalhos*.

### Componentes interactivos (`assets/js/main.js`)

| Componente | O que faz |
|---|---|
| **Altura do hero** | Mede o cabeçalho e guarda-o em `--topo-altura`, para o hero ocupar exactamente o ecrã |
| **Menu móvel** | Abaixo de 920 px o menu recolhe num botão; fecha com `Esc` ou ao escolher um link |
| **Obras em destaque** | Cartão sobre a colagem do hero que roda quatro obras a cada 6 s; pára ao passar o rato ou com o botão de pausa |
| **Filtro de obras** | Botões *Letreiros*, *Fachadas* e *Placas* mostram/ocultam obras pelo atributo `data-categoria` |
| **Lightbox** | Amplia a fotografia com `<dialog>` nativo; fecha com `Esc`, botão ou clique fora |
| **Formulário** | Valida os campos e abre o email do visitante já preenchido para `geral@imperio.ao` (ver [Formulário](#formulário-de-contacto)) |
| **Ano do rodapé** | Actualiza o ano automaticamente |

### Animações

A página abre com uma única sequência coordenada:

1. A colagem do portfólio abre em círculo a partir da direita (`clip-path`).
2. As letras "IMPÉRIO MUAMBUMBA" acendem como um reclame luminoso.
3. Uma linha laranja desenha-se ao longo do arco (`stroke-dashoffset`).
4. Entra o cartão de obras em destaque.

Depois disso, só um zoom muito lento na colagem. Quem tem a opção *reduzir movimento* activa no sistema vê tudo já montado, sem animação (`prefers-reduced-motion`).

### Formulário de contacto

Por defeito o site não precisa de servidor: ao enviar, abre o programa de email do visitante com o pedido preenchido.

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

1. Coloque a fotografia em `assets/img/` (JPG, até 1400 px de largura).
2. Em `obras.html`, copie um bloco `<figure class="obra">` e altere a imagem, o texto alternativo e a legenda.
3. Escolha a categoria em `data-categoria`: `letreiros`, `fachadas` ou `placas`.
4. Use `class="obra largo"` para fotografias horizontais que devem ocupar duas colunas. Para a grelha ficar completa, cada linha deve somar 4 colunas.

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
- [x] Galeria de obras com filtro e lightbox
- [x] Formulário de orçamento e botão de WhatsApp
- [x] Catálogo *Nossos trabalhos* no rodapé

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
