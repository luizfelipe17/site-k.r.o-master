# K.R.O Contabilidade — Site institucional

Site institucional da **K.R.O Consultoria Empresarial Previdenciária Tributária LTDA**, conhecida como **Oscar Contabilidade**, com mais de 25 anos de atuação em **Betim** e **Contagem** (MG).

🔗 **Produção:** https://www.oscarcontabilidade.com.br

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Seções do site](#seções-do-site)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como rodar localmente](#como-rodar-localmente)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Identidade visual](#identidade-visual)
- [SEO e compartilhamento](#seo-e-compartilhamento)
- [Deploy](#deploy)
- [Boas práticas adotadas](#boas-práticas-adotadas)

---

## Sobre o projeto

Página única que apresenta o escritório, seus serviços contábeis e previdenciários, a lista de documentos necessários para abrir uma empresa e os canais de contato das duas unidades.

O site é responsivo e funciona em computador, tablet e celular. Ele tem menu mobile, animações de entrada ao rolar a página e um botão flutuante para falar pelo WhatsApp.

## Seções do site

| # | Seção | Âncora | Conteúdo |
| --- | --- | --- | --- |
| 1 | **Início** | `#home` | Logo, frase de apresentação e botões para os serviços e o WhatsApp |
| 2 | **Objetivos** | `#objetivos` | Missão, visão e "por que nos contratar?" |
| 3 | **Serviços** | `#servicos` | Simples Nacional / Lucro Presumido, MEI / Pessoa Física e Previdenciário (INSS) |
| 4 | **Documentos** | `#documentos` | Tipos de empresa (MEI, SLU, LTDA) e documentos pessoais e da empresa |
| 5 | **Contato** | `#contato` | Unidades, e-mails, WhatsApp, telefone, horários e mapa com abas |
| 6 | **Sobre nós** | `#sobreNos` | História do escritório e números |
| — | **Rodapé** | — | Razão social, CNPJ, endereços, contatos e navegação |
| — | **Botão WhatsApp** | — | Botão fixo no canto da tela |

## Estrutura de pastas

```
site-k.r.o/
├── public/
│   ├── index.html          # HTML base, meta tags, Open Graph e dados estruturados (JSON-LD)
│   ├── manifest.json       # Configuração de app (ícones, cores)
│   ├── robots.txt
│   ├── favicon.ico
│   ├── logo192.png / logo512.png
│   └── og-image.png        # Imagem da prévia ao compartilhar o link
│
└── src/
    ├── index.js            # Ponto de entrada (React + Vercel Analytics)
    ├── index.css           # Variáveis de cor, fontes, botões e estilos globais
    ├── App.js              # Monta as seções na ordem da página
    │
    ├── data/
    │   └── empresa.js      # Endereços, e-mails, WhatsApp, telefone e horários
    │
    ├── hooks/
    │   └── useReveal.js    # Animação de entrada dos elementos com a classe .reveal
    │
    ├── components/
    │   ├── Header/         # Cabeçalho fixo e menu mobile
    │   ├── Home/           # Tela inicial
    │   ├── Objetivos/      # Missão, visão e diferenciais
    │   ├── Servicos/       # Lista de serviços
    │   ├── Documentos/     # Abertura de empresa
    │   ├── Contato/        # Unidades, horários e mapa
    │   ├── SobreNos/       # Sobre o escritório
    │   ├── Footer/         # Rodapé
    │   └── ButtonWhats/    # Botão flutuante do WhatsApp
    │
    ├── fontes/             # Avenir e Josefin Sans
    └── img/                # Logos e fotos (já otimizadas)
```

Cada componente fica na sua própria pasta, com um arquivo `.js` e o `.css` correspondente.

## Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org) 18 ou superior e npm.

```bash
# 1. Instalar as dependências
npm install

# 2. Rodar em modo de desenvolvimento (abre em http://localhost:3000)
npm start

# 3. Gerar a versão de produção (pasta build/)
npm run build
```

| Comando | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento, que recarrega a página a cada alteração |
| `npm run build` | Build otimizado para publicação na pasta `build/` |
| `npm test` | Executa os testes (Jest + Testing Library) |

## Como editar o conteúdo

### Contatos, endereços e horários

Todos os dados de contato ficam em **um único arquivo**: `src/data/empresa.js`.

```js
export const UNIDADES = [
  {
    id: "betim",
    nome: "Betim",
    endereco: "Rua Inconfidência, 510 - Sala 202 - Centro",
    cidade: "Betim - MG, 32600-100",
    email: "oscarcontabilidade@hotmail.com",
    whatsapp: "5531988997860",           
    whatsappFormatado: "(31) 98899-7860", 
  },
];
```

Ao alterar esse arquivo, o cabeçalho, a tela inicial, o contato, o rodapé, o botão flutuante e o mapa são atualizados automaticamente.

No mesmo arquivo também ficam:
- a **mensagem padrão do WhatsApp** (`MENSAGEM_WHATS`);
- o **assunto e o corpo do e-mail** (`ASSUNTO_EMAIL` e `CORPO_EMAIL`);
- a **razão social, o CNPJ e o telefone fixo** (`EMPRESA`);
- os **horários de atendimento** (`HORARIOS`).

### Serviços

Edite o array `SERVICOS` em `src/components/Servicos/Servicos.js`. Cada serviço tem título, imagem, texto alternativo e lista de itens. Para criar um bloco novo, basta adicionar um objeto ao array. A alternância entre imagem à esquerda e à direita é automática.

### Documentos para abertura de empresa

Edite os arrays `TIPOS`, `DOCS_PESSOAIS` e `DOCS_EMPRESA` em `src/components/Documentos/Documentos.js`.

### Animações

Qualquer elemento com a classe `reveal` aparece com animação ao entrar na tela:

```jsx
<div className="reveal">Conteúdo animado</div>
```

As animações são desativadas automaticamente para quem configurou o sistema para reduzir movimento.

## Identidade visual

As cores e fontes ficam em variáveis no topo de `src/index.css`:

| Variável | Cor | Uso |
| --- | --- | --- |
| `--grafite` | `#2A373F` | Cor principal da marca (cabeçalho, títulos, "Sobre nós") |
| `--grafite-escuro` | `#1D272D` | Rodapé e fundos escuros |
| `--creme` | `#D0CDC8` | Cor da logo, usada como destaque |
| `--papel` | `#F5F3EF` | Fundo das seções claras alternadas |
| `--linha` | `#E3DFD8` | Linhas divisórias |
| `--texto` / `--texto-suave` | `#1F2A30` / `#5B666D` | Textos |

**Tipografia:** *Josefin Sans* nos títulos e *Avenir* nos textos. Os arquivos estão em `src/fontes/`.

**Classes reutilizáveis:** `.container`, `.secao`, `.cabecalho-secao`, `.sobretitulo`, `.titulo-secao`, `.botao`, `.botao--cheio` e `.botao--claro`.

## SEO e compartilhamento

O arquivo `public/index.html` inclui:

- título e descrição otimizados para busca local (Betim e Contagem);
- tags **Open Graph** para a prévia do link no WhatsApp, Facebook e LinkedIn, usando `og-image.png`;
- **dados estruturados** (`AccountingService` do schema.org) com endereço, telefone e horários;
- verificação do **Google Search Console**;
- `lang="pt-BR"` e `theme-color` na cor da marca.

> Ao mudar endereço, telefone ou horário, atualize também o bloco `application/ld+json` em `public/index.html`, que não lê o arquivo `empresa.js`.

## Deploy

O site está hospedado na **[Vercel](https://vercel.com)**, que é integrada ao Vercel Analytics.

Configurações do projeto na Vercel:

| Campo | Valor |
| --- | --- |
| Framework | React |
| Build Command | `npm run build` |
| Output Directory | `build` |

Cada `push` na branch principal gera uma nova publicação automaticamente.

> O mapa usa o embed público do Google Maps e **não precisa de chave de API**. A variável `REACT_APP_KEY_GOOGLE`, se ainda estiver configurada na Vercel, pode ser removida.

## Boas práticas adotadas

- **Performance:** imagens comprimidas (o conjunto todo tem cerca de 0,8 MB), carregamento tardio (`loading="lazy"`) e `font-display: swap`.
- **Acessibilidade:** textos alternativos nas imagens, `aria-label` nos botões de ícone, menu que fecha com `Esc`, foco visível no teclado e respeito a `prefers-reduced-motion`.
- **HTML semântico:** `header`, `nav`, `main`, `section`, `article` e `footer`, com hierarquia correta de títulos e sem IDs duplicados.
- **Manutenção:** dados centralizados em `empresa.js`, listas geradas a partir de arrays e layout responsivo feito só com CSS, sem lógica de "é mobile?" em JavaScript.
- **Links:** WhatsApp no formato oficial `wa.me` com texto codificado, e links externos com `rel="noopener noreferrer"`.

---

© K.R.O Consultoria Empresarial Previdenciária Tributária LTDA — CNPJ 11.020.769/0001-98. Todos os direitos reservados.
