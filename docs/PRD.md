# PRD — Portfólio Online GH (Growth Hub)

> Documento-guia (AI-facing) do projeto. Auto-contido: um agente de IA deve conseguir
> evoluir o site lendo só este arquivo. Imperativo e determinístico.

## 1. Visão & objetivo

Site de portfólio da **GH (Growth Hub)** — estúdio de software/IA — que lista e explica,
como estudos de caso, os sistemas que a GH construiu para clientes. Objetivo: transmitir
competência técnica e gerar contato comercial (WhatsApp/e-mail).

- **Idioma:** pt-BR.
- **Tema:** dark, acento roxo (identidade GH).
- **Público:** potenciais clientes (donos de negócio, gestores).
- **Sucesso:** visitante entende o que a GH faz, navega os 6 cases e clica em "Fale com a GH".

## 2. Identidade visual (derivada da marca GH)

Paleta extraída dos SVGs oficiais (`logo e tipografia/`):

| Token | Hex | Uso |
|---|---|---|
| `--c-bg` | `#161616` | fundo base |
| `--c-bg-deep` | `#101011` | superfícies profundas |
| `--c-bg-elev` | `#1e1e22` | cards/superfícies elevadas |
| `--c-ink` | `#ededed` | texto principal |
| `--c-ink-dim` | `#a7a7ae` | texto secundário |
| `--c-accent` | `#694de2` | acento roxo (marca) |
| `--c-accent-2` | `#8b73ff` | acento roxo claro |

Gradiente de marca: roxo→preto. Tokens completos em `src/styles/tokens.css` (fonte única).

- **Tipografia:** display **Clash Display** + corpo **General Sans** (Fontshare, self-hosted em `public/fonts/*.woff2`). `@font-face` em `src/styles/global.css`.
- **Atmosfera:** glow radial roxo (`GlowBackdrop`), grão sutil (overlay `feTurbulence` em `body::after`, ~4%), hairlines, anel de acento no hover.
- **Logos da marca:** SVG em `public/brand/` (`simbolo-roxo`, `tipografia-branca`, `tipografia-roxa`). Referência por URL (`<img src>`), sem recolorir em runtime. `Wordmark.astro` escolhe branca/roxa por prop.

### Acento por projeto
Cada projeto tem um `accent` (cor da marca do cliente) aplicado só na sua página de detalhe
e no hover do card — a "moldura" GH permanece roxa. O acento é injetado via
`style="--accent:<hex>"` e referenciado com `var(--accent)`.

### Estratégia de capa (`LogoPlate` + `plateBg`) — CRÍTICO
As logos dos clientes têm **fundos inconsistentes** (verificado empiricamente com `sharp`,
não presumido pela presença de canal alpha). Cada projeto declara:
- `plate`: `transparent` | `light` | `dark` | `accent`
- `plateBg?`: cor **exata** do fundo "queimado" do PNG → a logo funde sem emenda na placa arredondada.

| Projeto | Fundo real do PNG | `plate` | `plateBg` |
|---|---|---|---|
| BrasilDTF | branco opaco | `light` | `#ffffff` |
| Porceli | `#111` (≈ card) | `transparent` | — (funde no escuro) |
| Manhattan Hotel | navy `#020028` | `dark` | `#020028` |
| NewCar | escuro `#00192a` | `dark` | `#00192a` |
| MaternaForte | creme `#fdf4ef` | `light` | `#fdf4ef` |
| Previa | branco opaco | `light` | `#ffffff` |

`LogoCover.astro` consome isso. **Regra:** ao adicionar projeto novo, verificar o pixel de
canto real do PNG (via sharp) e definir `plate`+`plateBg` — NUNCA presumir transparência.

## 3. Arquitetura de informação

- `/` (landing): Hero → Projetos (grid dos 6) → Sobre → Contato.
- `/projetos/[slug]` (1 por projeto): CaseStudyHero → desafio/solução → features → stack → CTA.
- `/404`.
- Navegação por âncoras com prefixo `/` (`/#projetos`) p/ funcionar a partir das páginas de detalhe.

## 4. Stack & arquitetura de código

- **Astro 6 (output static)** + **React islands** (`@astrojs/react`) + `@astrojs/sitemap` + **`astro-icon`** com o set **`@iconify-json/solar`** (ícones bold-duotone, renderizados inline em build). TS strict.
- **Ícones:** usar Solar bold-duotone via `import { Icon } from 'astro-icon/components'` → `<Icon name="solar:...-bold-duotone" />`. Cor = `currentColor` (herda o acento). Cada feature de projeto e cada pilar do "Sobre" tem ícone contextual próprio. Glyphs de marca/seta (WhatsApp, e-mail, setas) seguem no `components/ui/Icon.astro`.
- **Modular-arch (Feature-Sliced):** features em `src/modules/<feature>/` (`components/`, `data/`, `types/`, `utils/`). Globais agnósticos: `src/components/ui/`, `src/styles/`, `src/lib/seo/`. `src/pages/` e `src/layouts/` finos (só compõem módulos).

```
src/
├─ pages/        index.astro · projetos/[slug].astro (getStaticPaths) · 404.astro
├─ layouts/      BaseLayout.astro · ProjectLayout.astro
├─ styles/       tokens.css · global.css · utilities.css
├─ components/ui/  Button · Tag · Section · GlowBackdrop · Icon  (.astro, agnósticos)
├─ lib/seo/      Seo.astro
├─ assets/       brand/* · projects/*   (otimizados via astro:assets)
└─ modules/
   ├─ layout/    Navbar · MobileNav.tsx (ISLAND) · Footer · data/nav.ts
   ├─ brand/     Wordmark · Mark
   ├─ hero/      Hero
   ├─ projects/  data/projects.ts · types/project.ts · utils/getProject.ts
   │             components/ LogoCover · ProjectCard · ProjectsGrid
   │                         · CaseStudyHero · CaseStudyBody · FeatureList · StackList
   ├─ about/     About
   └─ contact/   data/contact.ts · Contact
```

### Islands (minimizar JS)
**1 island apenas:** `MobileNav.tsx` (`client:idle`) — toggle do menu mobile, Esc, lock de scroll.
Reveal on scroll = `IntersectionObserver` inline no `BaseLayout` (não é island). Sem theme toggle (dark only). Sem filtro (6 projetos).

### Modelo de dados — fonte única `src/modules/projects/data/projects.ts`
Tipo `Project` (em `types/project.ts`): `slug, name, client, category, year, tagline, summary,
problem, solution, features (ProjectFeature[] = { label, icon }), stack[], accent, cover (ImageMetadata), coverAlt, plate, plateBg?, metaDescription`.
A ordem do array = ordem na grid.

## 5. Conteúdo dos 6 projetos
BrasilDTF (SaaS: halftone/remoção de fundo/IA, Stripe) · Porceli Co. (CRM agência: pipeline/kanban/IA/métricas/prospecção/financeiro/contratos, Asaas+WhatsApp) · Manhattan Hotel (CRM hoteleiro + IA Instagram/WhatsApp + API de quartos) · NewCar (agente IA automotivo: estoque/fotos/áudio/qualificação no WhatsApp) · MaternaForte (site + área de membros multilogin + aulas + gateway) · Previa (cobrança: boletos + IA cobra D-2 via API oficial + repasse + relatórios). Copy completa no `projects.ts`.

## 6. Contato & marca (sem backend)
Links diretos (fonte: `src/modules/contact/data/contact.ts`):
- WhatsApp: `https://wa.me/5521991083870` (+55 21 99108-3870)
- E-mail: `method.growth.hub@gmail.com` (alinhado ao site oficial)
- Site oficial: `https://methodgrowthhub.com.br`
- Instagram: `https://www.instagram.com/growth.hub_ia/` (@growth.hub_ia)

Referenciados em: seção de Contato (4 canais + nota), rodapé (link da marca sob o tagline + coluna "Social"). Posicionamento e os 6 pilares do "Sobre" foram alinhados ao site oficial (agência de tecnologia desde 2024; soluções: Automações, Agentes de IA, Sistemas & CRM, SaaS, Sites & estrutura digital, Growth Map) + faixa "A tecnologia por trás" (OpenAI, Claude, Gemini, Llama, n8n, Supabase, Vercel, Stripe, Asaas, Zapier, Meta, Google Ads).

## 7. SEO / build / deploy
- `Seo.astro`: title, description, canonical, OG/Twitter, `lang=pt-BR`, `theme-color #161616`. Preload das fontes no `BaseLayout`.
- `@astrojs/sitemap` (`sitemap-index.xml`) + `public/robots.txt`. **Setar `site` real em `astro.config.mjs`** (hoje placeholder `growthhub.pages.dev`).
- Build: `npm run build` (= `astro check && astro build`) → `dist/` estático. Deploy Cloudflare Pages: build `npm run build`, output `dist`.
- Scripts: `dev`, `build`, `preview`, `check`.

## 8. Segurança (vibe coding)
- NUNCA commitar segredos/`.env` (não há segredos neste projeto — site estático).
- Links externos com `target="_blank"` SEMPRE com `rel="noopener noreferrer"` (já aplicado em CTAs/contato).
- Sem entrada de usuário / sem backend → superfície mínima. Se for adicionar formulário no futuro: validar/sanitizar input, rate-limit no endpoint, sem expor stack trace.

## 9. Pendências / próximos passos
- [ ] Criar `public/og/og-default.png` (1200×630) — hoje a meta OG aponta p/ arquivo ainda inexistente.
- [ ] Definir o domínio de deploy DESTA LP em `astro.config.mjs` (`site`) e atualizar `robots.txt`. (Obs.: `methodgrowthhub.com.br` é o site institucional existente; esta LP/portfólio é separada.)
- [ ] (Opcional) Seção de "Processo" (Diagnóstico→Arquitetura→Construção→Operação) e estatísticas de mercado (Gartner/McKinsey/IBM) — existem no site oficial e podem ser portadas.
- [ ] (Opcional) screenshots reais dos sistemas dentro de cada case study.
- [ ] (Opcional) OG por projeto.
