# 🎷 Tom's Jazz School

Site estático (landing page + páginas internas) de uma escola de música fictícia especializada em jazz, feito com **HTML5 e CSS3 puros**, com um pouco de JavaScript apenas para os formulários. Layout responsivo (mobile first) com visual *neo-brutalista*: bordas pretas, sombras sólidas e tons de laranja.

## 📄 Páginas

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Página inicial: hero, cards dos cursos e newsletter |
| `cursos.html` | Lista de todos os cursos com duração, formato e nível |
| `curso-piano.html` | Curso de Piano Popular |
| `curso-teoria-musical.html` | Curso de Teoria Musical |
| `curso-sax-alto.html` | Curso de Sax Alto |
| `curso-bateria.html` | Curso de Bateria |
| `eventos.html` | Agenda: jam sessions, recitais e workshops |
| `contato.html` | Endereço, telefone, e-mail e formulário de contato |
| `inscricao.html` | Formulário de inscrição / aula experimental |

### Navegação

- **Menu** (topo e rodapé): Inicio → `index.html`, Cursos → `cursos.html`, Eventos → `eventos.html`, Contato → `contato.html`.
- **Inscreva-se** e **Comece Agora** levam para `inscricao.html`.
- As setas de cada card abrem a página do curso.
- O botão **Inscreva-se** de cada curso abre `inscricao.html?curso=...` com o curso já selecionado no formulário.

## 🗂️ Estrutura

```
landing-pages_Toms-Jazz-School/
├── index.html
├── cursos.html
├── curso-piano.html
├── curso-teoria-musical.html
├── curso-sax-alto.html
├── curso-bateria.html
├── eventos.html
├── contato.html
├── inscricao.html
├── style.css      # estilos de todas as páginas
├── script.js      # formulários (pré-seleção de curso e mensagem de envio)
├── img/           # logo, ícones e ilustração do hero
├── LICENSE
└── README.md
```

## 🛠️ Tecnologias

- HTML5 semântico (`header`, `main`, `section`, `article`, `nav`, `footer`)
- CSS3: variáveis (`:root`), Flexbox, Grid, pseudo-elementos e media queries
- Fonte [Roboto](https://fonts.google.com/specimen/Roboto) (Google Fonts)
- JavaScript puro (sem bibliotecas)

### Breakpoints

| Largura | Mudança |
| --- | --- |
| até 640px | Layout em coluna (celular) |
| ≥ 640px (`40rem`) | Cards lado a lado |
| ≥ 768px (`48rem`) | Cabeçalho em linha; grades de 2/3 colunas nas páginas internas |
| ≥ 1152px (`72rem`) | Hero em duas colunas; títulos maiores |
| ≥ 1280px (`80rem`) | Container máximo de 80rem |

### Cores

| Variável | Cor |
| --- | --- |
| `--color-primary` | `#ed4d18` |
| `--color-secondary` | `#FF9A3C` |
| `--color-black` | `#000` |
| `--color-white` | `#fff` |

## 🚀 Como rodar

Não precisa instalar nada:

1. Clone o repositório:
   ```bash
   git clone https://github.com/valprogramacao/landing-pages_Toms-Jazz-School.git
   ```
2. Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

> Todas as imagens estão na pasta `img/`, então o site funciona também sem internet (só a fonte Roboto vem do Google Fonts).

## 📝 Observações

- Os formulários (contato, inscrição e newsletter) **não têm back-end**: ao enviar, apenas uma mensagem de confirmação aparece na tela. Para receber os dados de verdade, ligue o `action` dos formulários a um serviço como Formspree, Netlify Forms ou uma API própria.
- Endereço, telefone e e-mail da página de contato são **fictícios** e servem só como exemplo.

## 📷 Imagens

Logo, ícones e ilustração do hero vêm do projeto original. As fotos das páginas internas ficam na pasta `img/` em formato `.avif` (fotos gratuitas do [Unsplash](https://unsplash.com/license)):

| Arquivo | Usada em | Autor |
| --- | --- | --- |
| `recital-piano.avif` | Cursos, Piano Popular, Eventos (Recital) | 
| `partitura.avif` | Cursos, Teoria Musical | Unsplash |
| `notie-sax.avif` | Cursos, Sax Alto, Eventos (Noite do Sax) | Unsplash |
| `photo-sax.avif` | Topo da página Cursos | Unsplash |
| `bateria.avif` | Cursos, Bateria | [Daniel Bernard]
| `photo-jazz.avif` | Eventos (topo e Jam Session) | 
| `photo-bateria.avif` | Eventos (Workshop), Inscrição | 
| `photo-piano.avif` | Contato | Unsplash |

> O formato AVIF funciona em todos os navegadores atuais (Chrome, Edge, Firefox e Safari 16+).

## 📄 Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).

Desenvolvido por **Valdirene Bombini**.
