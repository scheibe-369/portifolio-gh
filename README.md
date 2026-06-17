# Portfólio GH (Growth Hub)

Site de portfólio da **GH (Growth Hub)** — estúdio de software/IA. Lista e explica, como
estudos de caso, os sistemas que a GH construiu para clientes. Tema dark com acento roxo,
em **pt-BR**.

🔗 **Produção:** https://portifolio.methodgrowthhub.com.br

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Astro 6](https://astro.build) — output **estático** (SSG) |
| Ilhas interativas | React 19 (`@astrojs/react`) — só onde precisa (ex.: menu mobile) |
| Ícones | `astro-icon` + `@iconify-json/solar` |
| SEO | `@astrojs/sitemap` + componente `Seo.astro` |
| Imagens | `sharp` (otimização em build) |
| Tipografia | Clash Display (display) + General Sans (corpo), self-hosted em `public/fonts/*.woff2` |
| Hospedagem | Cloudflare Pages (deploy via Wrangler) |

---

## Arquitetura — Feature-Sliced / Module-Scoped

O código segue **arquitetura modular**: cada feature é uma vertical coesa (UI + dados +
tipos + utils) dentro de `src/modules/`. Nada de lógica de feature poluindo pastas globais.

```
src/
├── modules/                 # features verticais e isoladas
│   ├── hero/                #   cada uma com components/ data/ types/ utils/
│   ├── about/
│   ├── projects/            #   data/projects.ts = fonte única dos cases
│   ├── contact/
│   ├── layout/              #   Navbar, Footer, MobileNav (ilha React)
│   └── brand/               #   Mark / Wordmark (logos da marca)
├── components/ui/           # primitivos genéricos e reusáveis (Button, Section, Tag…)
├── layouts/                 # BaseLayout, ProjectLayout
├── lib/seo/                 # Seo.astro
├── styles/                  # tokens.css (fonte única de design tokens) + global/utilities
└── pages/                   # index.astro, projetos/[slug].astro, 404
```

- **Design tokens** centralizados em `src/styles/tokens.css` (cores da marca, espaçamentos).
- **Projetos** são data-driven: editar `src/modules/projects/data/projects.ts` adiciona/altera
  um case; a ordem do array é a ordem na grid. As páginas de detalhe são geradas via rota
  dinâmica `src/pages/projetos/[slug].astro`.
- Cada projeto tem um `accent` (cor do cliente) aplicado só na sua página/hover; a "moldura"
  GH permanece roxa.

> Detalhes completos de identidade visual, estratégia de capas das logos e regras de conteúdo
> estão em [`docs/PRD.md`](docs/PRD.md) (documento-guia AI-facing do projeto).

---

## Rodando localmente

Requer Node.js LTS.

```bash
npm install        # instala dependências
npm run dev        # servidor de dev em http://localhost:4321
```

Outros scripts:

```bash
npm run build      # astro check + build estático para dist/
npm run preview    # serve o build de dist/ localmente
npm run check      # type-check (astro check)
```

---

## Deploy (Cloudflare Pages)

O site é estático; o build vai para `dist/` e é publicado no projeto **`portifolio-gh`** da
Cloudflare Pages (domínio `portifolio.methodgrowthhub.com.br`).

```bash
npm run build
npx wrangler pages deploy dist --project-name portifolio-gh
```

> O `wrangler` precisa de um token Cloudflare com permissão de deploy (via
> `CLOUDFLARE_API_TOKEN`). Estado local do wrangler (`.wrangler/`) é ignorado pelo git.

---

## Estrutura do repositório

Apenas o código-fonte do portfólio é versionado. Ficam **fora** do git (`.gitignore`):
`node_modules/`, `dist/`, `.astro/`, `.wrangler/`, `.env*` e a pasta `heart/` — esta última
é um **projeto separado**, com repositório próprio
([`scheibe-369/iara-presente-dois-meses`](https://github.com/scheibe-369/iara-presente-dois-meses)),
apenas aninhada fisicamente nesta pasta.
