# Almeida & Rocha — Landing Page

Landing page em Next.js (App Router) + TypeScript + Tailwind CSS para o
escritório de advocacia Almeida & Rocha, com scrollytelling premium via
`position: sticky` (desktop) e animações de fade-in/slide-up orientadas por
`IntersectionObserver`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

- `app/layout.tsx` — fontes (Sora + Inter via `next/font/google`) e metadata
- `app/page.tsx` — composição das seções
- `app/globals.css` — Tailwind + classes utilitárias (`section-dark`,
  `section-light`, `reveal`, botões)
- `components/` — Navbar, Hero, PracticeAreas, AboutSticky, ResultsSticky,
  Testimonials, FinalCta, Footer, FadeIn
- `hooks/useInView.ts` — hook de IntersectionObserver reutilizado pelo
  `FadeIn`

## Notas

- Substitua os dados de placeholder (telefone, WhatsApp, endereço, OAB,
  depoimentos, fotos) pelos dados reais do escritório antes de publicar.
- As seções "Sobre o Escritório" e "Resultados/Casos" usam painéis de
  mídia estilizados via CSS (sem imagens reais) — troque por fotos/vídeo
  reais quando disponíveis, mantendo a mesma estrutura de grid.
- Teste responsividade em 375px, 768px e 1440px antes de publicar.
