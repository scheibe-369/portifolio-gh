# TODO — Portfólio GH (Growth Hub)

## Plano (Astro + React islands · modular-arch · tema dark roxo)

- [x] Scaffold Astro 6 (static) + `@astrojs/react` + `@astrojs/sitemap` + TS strict + alias `@/*`
- [x] `npm install` deps
- [x] Copiar/renomear assets → `src/assets/` (brand SVG + 6 PNGs) e `public/brand/`
- [x] Self-host fontes (Clash Display + General Sans) em `public/fonts/`
- [x] Design system: `tokens.css` · `global.css` (@font-face, grain) · `utilities.css`
- [x] SEO `lib/seo/Seo.astro` + `BaseLayout` (preloads, reveal IO) + `ProjectLayout`
- [x] UI primitivos agnósticos: `Button` · `Tag` · `Section` · `GlowBackdrop` · `Icon`
- [x] Módulo `brand`: `Mark` · `Wordmark`
- [x] Módulo `layout`: `Navbar` · `MobileNav.tsx` (ISLAND `client:idle`) · `Footer` · `data/nav.ts`
- [x] Módulo `contact`: `data/contact.ts` (wa.me + e-mail) · `Contact`
- [x] Módulo `projects`: `types` · `data` (6 cases) · `utils` · `LogoCover` · `ProjectCard` · `ProjectsGrid` · `CaseStudyHero/Body` · `FeatureList` · `StackList`
- [x] Módulos `hero` e `about`
- [x] Páginas: `index.astro` · `projetos/[slug].astro` (getStaticPaths) · `404.astro` · `robots.txt`
- [x] `astro check` + `astro build` limpos (0 erros)
- [x] Verificação visual (screenshots desktop + mobile + cases)
- [x] **Correção das capas:** auditar alpha real dos PNGs e aplicar `plateBg` exato por projeto
- [x] PRD guia (`docs/PRD.md`)

## Pendências (não-bloqueantes)
- [ ] `public/og/og-default.png` (1200×630)
- [ ] Domínio real em `astro.config.mjs` (`site`) + `robots.txt`
- [ ] Confirmar e-mail (`methodgrowth.hub` vs `method.growth.hub`)
- [ ] (Opcional) screenshots reais dos sistemas em cada case
- [ ] Deploy Cloudflare Pages

---

## Review

**O que foi entregue:** portfólio completo da GH em Astro estático — landing (hero, grid dos 6
projetos, sobre, contato) + uma página de case study por projeto (`/projetos/[slug]`), tema dark
com acento roxo derivado da marca, tipografia Clash Display + General Sans self-hosted, 1 único
island React (menu mobile), SEO + sitemap, build 100% estático pronto p/ Cloudflare Pages.

**Arquitetura:** modular-arch respeitada — toda feature em `src/modules/<feature>/`; globais
só agnósticos. `pages/`/`layouts/` finos.

**Verificação:** `astro check` 0 erros / 0 warnings (33 arquivos); `astro build` gera 8 páginas +
sitemap; imagens otimizadas p/ webp (BrasilDTF 252kB→13kB etc.). Conferido visualmente via Chrome
headless (home desktop/mobile + cases). Capas dos 6 logos legíveis e coesas no tema dark.

**Destaque técnico:** a auditoria inicial de alpha estava errada (canal RGBA ≠ fundo transparente).
Verifiquei o pixel de canto real de cada PNG com `sharp` e introduzi `plateBg` (cor exata do fundo)
para a logo fundir sem emenda na placa — ver `tasks/lessons.md`.
