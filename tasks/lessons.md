# Lessons

## 1. Canal alpha (RGBA) ≠ fundo transparente — verificar pixel real
**Contexto:** ao montar as capas dos projetos, uma auditoria classificou PNGs como
"transparentes" só porque tinham canal alpha (RGBA). Mas BrasilDTF e MaternaForte eram RGBA
com fundo **opaco pintado** (branco / creme). Resultado: renderizavam como blocos crus
(branco/creme) sobre o card escuro.

**Correção:** inspecionar o pixel de canto real com `sharp` (`hasAlpha` + valor RGBA do canto)
antes de decidir a estratégia. Quando há fundo opaco, declarar `plateBg` = cor exata desse fundo
para a imagem fundir sem emenda numa placa arredondada.

**Regra para mim:** nunca presumir transparência pela presença de canal alpha. Sempre amostrar
o pixel de canto (`(2,2)` e `(w-3,h-3)`). Se `alpha=255`, é fundo pintado → tratar como placa
com `plateBg` da cor amostrada.

**Como aplicar:** ao adicionar projeto novo em `projects.ts`, rodar o snippet sharp de amostragem
de canto e setar `plate` + `plateBg` de acordo. Ver `docs/PRD.md` §2.

## 2. SVG no Astro — usar `public/` + `<img src>` quando o comportamento de import varia
Em vez de depender do import de `.svg` (que muda entre versões do Astro: ImageMetadata vs
componente), coloquei os SVGs da marca em `public/brand/` e referenciei por URL. À prova de versão
e sem recolorir em runtime (escolho a variante pré-colorida por prop).

## 3. Ícones: não usar glyph fino "feito à mão" em superfície sutil
Usei um ícone `spark` (stroke 1.6px) em cor de acento sobre fundo de baixa opacidade nos
cards de entrega. Resultado: sumiam, parecia "sem ícone". Lição: para ícones de conteúdo,
usar uma biblioteca pública sólida e variante preenchida/duotone (aqui: **Solar bold-duotone**
via `astro-icon` + `@iconify-json/solar`), com ícone **contextual por item**, não um genérico só.
Validar os nomes contra o `icons.json` instalado antes de usar (nome inválido quebra o build).

## 4. Verificação visual headless no Windows sem Playwright
Chrome/Edge já instalados → `chrome.exe --headless=new --screenshot=out.png --window-size=W,H
--virtual-time-budget=5000 URL` captura a página servida pelo `astro preview`. `--virtual-time-budget`
dá tempo das fontes/animações assentarem antes do print. Suficiente p/ validar layout sem instalar nada.
