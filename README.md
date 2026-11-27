# Império Muambumba — Website

Site institucional da **IMPERIO MUAMBUMBA** (Dundo, Lunda-Norte, Angola).
*Um contacto, uma solução.*

Site estático em HTML, CSS e JavaScript puro: sem frameworks, sem build, sem dependências.
Abre directamente no browser e pode ser alojado em qualquer servidor (cPanel, Netlify, Vercel, GitHub Pages).

## Estrutura

```
Imperio_Muambumba/
├── index.html        Página inicial
├── empresa.html      Apresentação, historial, missão/visão/valores, compromisso
├── servicos.html     As seis áreas de actuação (com âncoras: #fachadas, #eventos, …)
├── obras.html        Galeria de obras com filtro e ampliação de fotos
├── contacto.html     Formulário de orçamento, contactos e mapa
└── assets/
    ├── css/style.css Estilos (cores e tipografia em :root no topo)
    ├── js/main.js    Menu móvel, filtro de obras, lightbox, formulário
    └── img/          Fotografias das obras e logótipo (coroa em SVG)
```

## Ver localmente

No Cursor, instale a extensão **Live Server** e clique em "Go Live" com o `index.html` aberto,
ou no terminal:

```bash
npx serve .
# ou
python3 -m http.server 8000
```

## Identidade visual

| Token | Cor | Uso |
|---|---|---|
| `--laranja` | `#EF7D00` | Cor da marca, botões principais |
| `--aluminio` | `#DCDEDF` | Fundo "painel ACM" |
| `--grafite` | `#25282C` | Texto, faixas escuras |
| `--laterite` | `#5A2310` | Terra da Lunda, chamada para contacto |

Tipografia (Google Fonts): **Big Shoulders Display** (títulos, estilo sinalética) e **Archivo** (texto).

O conceito parte do próprio trabalho da empresa: o fundo imita painéis de Alucobond/ACM com juntas,
o nome aparece em letras 3D que "acendem" como um reclame luminoso, e as fotos têm um canto
facetado inspirado na coroa do logótipo.

## Formulário de contacto

Por defeito, o formulário abre o programa de email do visitante já preenchido para `geral@imperio.ao`.
Para receber os pedidos directamente sem depender do email do visitante:

1. Crie uma conta gratuita em [formspree.io](https://formspree.io) e um formulário novo.
2. Em `contacto.html`, adicione ao `<form id="form-contacto">`:
   `action="https://formspree.io/f/SEU_ID" method="POST"`
3. O JavaScript detecta o `action` e deixa o envio seguir normalmente.

## Editar conteúdos

- **Textos**: directamente em cada `.html`.
- **Cabeçalho e rodapé** repetem-se em todas as páginas: ao alterar um, altere nas cinco.
- **Nova obra**: copie um bloco `<figure class="obra">` em `obras.html`, aponte para a nova imagem
  em `assets/img/` e escolha `data-categoria` = `letreiros`, `fachadas` ou `placas`.
  Use `class="obra largo"` para uma foto horizontal ocupar duas colunas.
- **WhatsApp**: o botão flutuante usa o número `+244 923 568 674` (link `wa.me/244923568674`).

## A confirmar antes de publicar

- [ ] Email oficial: `geral@imperio.ao` (o portfólio usa `imperiomuambumba123@gmail.com`)
- [ ] Domínio: `www.imperiolnorte.co.ao`
- [ ] Números de telefone activos
- [ ] Fotografias da EXPO DUNDO para a secção de projecto de referência
# Imperio_Muambumba
