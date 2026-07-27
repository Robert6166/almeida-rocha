# Design System — Almeida & Rocha (landing page)

**Fonte:** `almeida-rocha/` (código-fonte local)
**Extraído em:** 2026-07-24
**Tipo de fonte:** codebase local

## Tipografia

| Elemento | Família | Peso | Tamanho (mobile → desktop) | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| H1 (hero) | Sora | 300 | text-3xl → text-6xl | leading-tight / 1.1 no desktop | tracking-wide |
| H2 (seções) | Sora | 300 | text-2xl → text-4xl | leading-tight | tracking-wide |
| Corpo (p) | Inter | 400 | text-sm/base → text-lg | leading-relaxed | normal |
| Eyebrow / label | Inter | 600 (semibold) | text-xs → text-sm | normal | tracking-[0.2em], uppercase |
| Botão / CTA | Inter | 600 (semibold) | text-sm | normal | tracking-wider, uppercase |

**Como carregar:** `next/font/google` — Sora (pesos 300/400/600, var `--font-sora`) + Inter (pesos 400/500/600, var `--font-inter`), aplicadas via classes Tailwind `font-sora` / `font-inter`.

## Paleta de cores

| Nome do token | Hex | Uso observado |
|---|---|---|
| `grafite` | `#0F1822` | fundo escuro principal (`.section-dark`, navbar, cards escuros) |
| `offwhite` | `#F7F7F8` | texto claro sobre fundo escuro, fundo de `.section-light` |
| `dourado` | `#C9A86A` | destaque/CTA, eyebrows, ícones, bordas de badge, cor do brilho pulsante |

## Espaçamento, raio e sombra

- **Container / largura máxima:** 1280px (`max-w-content`), padding lateral `px-6 sm:px-8 lg:px-12`
- **Padding vertical entre seções:** `py-24` (mobile) → `py-32` (desktop, `sm:py-32`)
- **Border-radius:** botões e navbar `rounded-full`; cards `rounded-2xl`; painéis de mídia (about/results) `rounded-3xl`
- **Box-shadow:** cards `shadow-sm` → `shadow-lg` no hover; navbar `shadow-lg shadow-black/20`; botão WhatsApp flutuante `shadow-lg shadow-black/30`

## Breakpoints e comportamento responsivo

| Breakpoint | O que muda |
|---|---|
| < 768px (mobile) | Navbar vira menu hambúrguer; grids de cards em 1 coluna; painéis `sticky` viram blocos estáticos empilhados |
| 768–1024px (tablet) | Grid de cards passa a 2 colunas (`sm:grid-cols-2`) |
| ≥ 1024px (`lg`) | Grid de "Áreas de Atuação" vai a 4 colunas; grids de 2 colunas (Sobre/Resultados) ativam; `position: sticky` é ativado nos painéis de mídia (`lg:sticky lg:top-28`) |

## Padrões estruturais e de interação

- **Navbar:** fixa desde o início do scroll, formato *pill* flutuante (`rounded-full`), fundo `bg-grafite/90` com `backdrop-blur-md`, borda branca 10% opacidade; vira hambúrguer abaixo de 768px.
- **Ordem das seções:** Hero (full-height) → Áreas de Atuação (grid de cards) → Sobre o Escritório (sticky scroll #1) → Resultados/Casos (sticky scroll #2, com contador animado) → Depoimentos (grid de cards) → CTA final → Footer.
- **Animações de entrada:** fade-in + slide-up (`opacity-0 translate-y-4` → `opacity-100 translate-y-0`, 700ms) via `IntersectionObserver` (`threshold: 0.15`, dispara uma vez); variante fade-in + escala (`scale-95` → `scale-100`, 500ms) usada especificamente nos cards de Áreas de Atuação e Depoimentos para um efeito de entrada mais acentuado.
- **Sticky scroll:** usado em "Sobre o Escritório" e "Resultados/Casos" — a coluna direita (mídia/contador) fica `sticky` (`top-28`) enquanto a coluna esquerda de texto rola por baixo; desativado abaixo de `lg` (vira bloco normal empilhado).
- **Outros efeitos:** contador numérico animado (easing cúbico, ~900ms) na seção de Resultados, trocando de valor conforme o `IntersectionObserver` detecta qual "passo" de texto está mais próximo do centro da viewport (`rootMargin: "-45% 0px -45% 0px"`); botões com brilho pulsante contínuo (`animate-pulse-glow`, para no hover); botão de WhatsApp flutuante fixo no canto inferior direito com pulso verde.
- **Componentes reutilizáveis identificados:** `Navbar`, `Footer`, `Hero`, `PracticeAreas`, `AboutSticky`, `ResultsSticky`, `Testimonials`, `FinalCta`, `WhatsAppButton`, `FadeIn` (wrapper de animação de entrada reutilizado em quase todo o site) e o hook `useInView` (IntersectionObserver reutilizável).

## Código pronto para colar

```ts
// tailwind.config.ts — theme.extend
colors: {
  grafite: "#0F1822",
  offwhite: "#F7F7F8",
  dourado: "#C9A86A",
},
fontFamily: {
  sora: ["var(--font-sora)", "sans-serif"],
  inter: ["var(--font-inter)", "sans-serif"],
},
maxWidth: {
  content: "1280px",
},
keyframes: {
  "pulse-glow": {
    "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,168,106,0.45)" },
    "50%": { boxShadow: "0 0 0 14px rgba(201,168,106,0)" },
  },
},
animation: {
  "pulse-glow": "pulse-glow 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
},
```

```css
/* CSS custom properties, se o projeto de destino não usar Tailwind */
:root {
  --color-grafite: #0F1822;
  --color-offwhite: #F7F7F8;
  --color-dourado: #C9A86A;
  --font-heading: "Sora", sans-serif;
  --font-body: "Inter", sans-serif;
}
```

## Observações

O site usa fotos reais (não CSS puro) no hero, nos cards de áreas de atuação e na seção "Sobre" — cada foto tem um overlay em degradê (`from-grafite/80` a `transparent`) para manter o texto/ícone legível por cima. O tratamento de "textura" (grão de filme via `feTurbulence` em SVG) aparece no hero para dar acabamento editorial, mesmo em cima de foto real.
