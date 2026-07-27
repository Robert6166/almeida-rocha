# Design System — Marble (marble.studio) — referência para Almeida & Rocha

**Fonte:** HTML/CSS extraído manualmente pelo usuário via DevTools (marble.studio)
**Extraído em:** 2026-07-27
**Tipo de fonte:** código-fonte colado (Next.js + CSS Modules, classes ofuscadas tipo `.d_h`, `.p_by` — os nomes não têm significado, o que importa são os valores computados abaixo)

## Tipografia

| Elemento | Família | Peso | Tamanho (mobile → desktop) | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| Headline hero (`hd-140`) | Hellix | 400 | 6.2rem → 14rem | 0.8–0.9 | -0.04em |
| H2 seção (`hd-80`) | Hellix | 400 | 5rem → 8rem | 0.8 | -0.04em |
| Headline gigante (`hd-240`) | Hellix | 400 | — → 24rem (usada em destaques tipo número/estatística) | 0.8 | -0.04em |
| Corpo (`pm-16`/`pd-20`) | NeueHaasGroteskDisplay | 400 | clamp(14.4–19.2px) | 1.4–1.6 | normal |
| Label/eyebrow | NeueHaasGroteskDisplay | 500 | clamp(10.8–14.4px) | 1.2 | 0.05em, uppercase |

**Sistema de escala fluida:** o `html` define `font-size` em `vw` (2.66vw mobile / 1.66vw tablet / 0.69vw desktop, com teto em ~13.3px no desktop) — todo o resto do site usa `rem`, então o tamanho de tudo escala fluidamente com a largura da tela, sem quebra abrupta em breakpoints. **Como adaptar:** usar `clamp()` no Tailwind (`text-[clamp(...)]`) alcança o mesmo efeito sem precisar mexer no `font-size` do `html` (mais seguro, não afeta o resto do layout de forma imprevisível).

**Como carregar:** duas fontes autohospedadas via `@font-face` (`.woff2`/`.woff`) — Hellix (display/heading) e NeueHaasGroteskDisplay (corpo). Para o projeto de advocacia, usar substitutas gratuitas de peso/geometria parecida via `next/font/google`: **Hellix → "General Sans" ou "Clash Display"**; **NeueHaasGroteskDisplay → "Inter" ou "Aeonik"-like ("Geist Sans")**.

## Paleta de cores

| Nome do token | Hex / valor | Uso observado |
|---|---|---|
| `black` | `#000000` | fundo principal das seções escuras |
| `anthracite` | `#0e0e0e` | fundo alternativo escuro |
| `white` | `#ffffff` | texto sobre fundo escuro |
| `grey-light` | `#f4f4f4` | fundo de seções claras (cards, formulário) |
| `grey` | `#9c9c9c` | texto secundário |
| `grey-medium` | `#4f4f4f` | texto terciário |
| `grey-dark` | `#262626` | badges neutros, botão hover state |
| `white-border` | `hsla(0,0%,100%,.15)` | bordas sutis sobre fundo escuro |
| **cor de destaque por página** (`--theme`) | ex: `#781EDC` (roxo) | ponto/glow decorativo acima do H2, muda por seção/página via CSS var inline |
| accent `red` | `#fe3514` | badge/estado de erro/destaque pontual |
| accent `blue` | `#0e66ff` | badge/destaque pontual |
| accent `purple` | `#781edc` | badge/destaque pontual, cor "theme" padrão |

**Observação de uso:** assim como no site do Stefano, é fundamentalmente **preto/branco/cinza**, mas aqui com **três cores de destaque alternáveis** (vermelho, azul, roxo) usadas em badges e como "tema" pontual por seção — não uma única cor fixa como fizemos no rs-portfolio.

## Espaçamento, raio e sombra

- **Container:** `88.8vw` (mobile/tablet) → `132rem` fixo (desktop), max-width `1920px`
- **Padding vertical de seção:** `6rem` mobile → `9.6rem`–`12rem` desktop
- **Border-radius:** `.8rem` em cards/imagens grandes, `4rem` (pill total) em botões e badges, `.2rem`–`.4rem` em elementos pequenos
- **Sem box-shadow tradicional** — profundidade vem de sobreposição de camadas com blur de fundo (`backdrop-filter: blur(4px)` no modal de vídeo) e overlays semitransparentes (`rgba(0,0,0,.5)`, `rgba(0,0,0,.95)`)

## Easings assinatura (usar sempre os mesmos, é o que dá a sensação de "premium/autoral")

- **`cubic-bezier(.16,1.08,.38,.98)`** — a curva principal, usada em quase toda entrada/hover: tem um leve "overshoot" (passa um pouco do valor final e volta), dá uma sensação de mola suave, não bruta
- **`cubic-bezier(.26,1.04,.54,1)`** — usada em transições de cor/background (hover de botão)
- **`cubic-bezier(.77,0,.175,1)`** — usada em saídas (ease-in mais abrupto), como o sublinhado de link recolhendo

## Botões (sistema com uma base + variantes)

- **Base:** uppercase, `inline-flex`, sem borda/fundo por padrão, ícone SVG interno anima em hover
- **Circular** (ícone só): `clamp(36px,4rem,48px)` mobile → `clamp(45px,5rem,60px)` desktop, `border-radius: 50%`
- **Pill** (texto + ícone): mesma altura, `border-radius` total (formato cápsula), ícone desliza `translate3d(.4rem,0,0)` no hover
- **Variante sólida:** fundo = `--color`, texto = `--background`; no hover/active, inverte (fundo vira `--background`, texto vira `--color`) — troca de cor controlada por CSS custom properties, não classes fixas, o que permite trocar o tema por botão
- **Variante outline:** transparente com borda 1px
- **Link sublinhado:** `::after` com `transform: scaleX(0)→scaleX(1)` a partir da esquerda, mesma curva de easing

## Badges/Pills de categoria

Pill pequena, `border-radius: 4rem`, uppercase, `padding: .5rem 1rem`:
- Outline neutro (transparente + borda 10% opacidade)
- Sólido cinza-escuro (`#262626`)
- Sólido vermelho (`#fe3514`)
- Sólido azul (`#0e66ff`)
- Sólido roxo (`#781edc`)

→ Para advocacia, dá pra reaprovever esse sistema pra **áreas de atuação** (ex: "Trabalhista" azul, "Cível" roxo, "Criminal" vermelho, "Consultivo" cinza).

## Padrões estruturais e de interação

- **Reveal de palavra** (`.r_y`): cada palavra do título fica num `<span>` com `overflow: clip`, e o `<span>` interno começa em `transform: translate(100%,100%)` (desloca pra baixo-direita) e anima pra `translate(0,0)` — visualmente entra "de dentro" do próprio espaço da palavra, não de fora da tela. Desativado em mobile (`transform: none !important` — em telas pequenas o reveal de palavra é removido, só aparece direto).
- **Motor de "smooth scroll" customizado:** cada seção (`.smoothscroll`) recebe `position: fixed` + `transform: translate3d(x, y, 0)` atualizado via JS conforme o scroll real da página. Pra isso funcionar, cada seção tem uma **div espaçadora** (`aria-hidden`, `height` explícito em px, ex: `height: 306px`) logo antes dela no fluxo normal do documento — é essa div que "empurra" a altura total da página, enquanto a seção de verdade fica fixa e se move via transform. Esse é o padrão clássico de bibliotecas tipo **Lenis**: o scroll nativo continua acontecendo (a barra de rolagem é real), mas o conteúdo visual é reposicionado via transform em vez de deixar o navegador scrollar o layout diretamente — fica mais suave e permite sincronizar animações com precisão ao progresso do scroll.
- **Formas orgânicas (blob) em canvas:** cada seção de conteúdo tem uma forma abstrata desenhada em `<canvas>` atrás do título, dentro de um wrapper que recebe `rotate(Ndeg)` conforme a posição de scroll (a rotação muda de seção pra seção, ex: `-16.58deg` → `-37.42deg`) — dá sensação de movimento contínuo passando pela página.
- **Botão "voltar ao topo"/scroll indicator:** seta pequena, círculo com borda, no canto inferior do hero.
- **Modal de vídeo:** overlay com fundo escurecido + `backdrop-filter: blur(4px)`, o vídeo entra com `scale3d(.95→1)` + fade, player customizado com barra de progresso, play/pause, tempo.
- **Nav:** posição absoluta sobre o hero (não fixa no topo do documento), com links que entram animados em cascata via `transition-delay` incremental por item (`--delay: 0.1s, 0.15s, 0.2s...`) — cada link do menu aparece com um pequeno atraso em relação ao anterior.

## Código pronto para colar

```ts
// tailwind.config.ts (ou tokens equivalentes) — para Almeida & Rocha
colors: {
  black: "#000000",
  anthracite: "#0e0e0e",
  "grey-light": "#f4f4f4",
  grey: "#9c9c9c",
  "grey-medium": "#4f4f4f",
  "grey-dark": "#262626",
  // trocar as 3 cores de destaque do Marble por 3 cores de área de atuação:
  trabalhista: "#0e66ff",  // era 'blue'
  civel: "#781edc",        // era 'purple'
  criminal: "#fe3514",     // era 'red' — cuidado: vermelho pode soar "erro/urgência" demais pra advocacia, avaliar se cabe
},
```

```css
/* Easings assinatura — usar em toda transição/animação GSAP ou CSS */
:root {
  --ease-premium: cubic-bezier(0.16, 1.08, 0.38, 0.98);
  --ease-hover: cubic-bezier(0.26, 1.04, 0.54, 1);
  --ease-out-sharp: cubic-bezier(0.77, 0, 0.175, 1);
}
```

## Observações

- O motor de smooth-scroll (Lenis-like) é a peça tecnicamente mais pesada de replicar fielmente — envolve interceptar o scroll nativo, sincronizar `transform: translate3d` em cada seção, e recalcular alturas de espaçadores no resize. Isso é factível com a biblioteca **Lenis** (`npm install lenis`), que é exatamente o que sites desse padrão usam por baixo — não precisamos reinventar o motor do zero, só configurar a Lenis + GSAP ScrollTrigger integrados (padrão oficial recomendado pela própria GSAP).
- O reveal de palavra "de dentro pra fora" (translate 100%,100% ao invés de vir de fora da tela) é uma variação sutil mas perceptível do que já fizemos no `WordReveal` do rs-portfolio — dá pra ajustar facilmente.
- As formas de canvas rotativas são decorativas/abstratas (não são letras/símbolos legíveis) — mais simples de aproximar do que os glifos 3D que fizemos antes, inclusive pode ser feito em 2D (canvas ou SVG) sem precisar de WebGL/three.js.
- Cores vermelho/azul/roxo como "badges de categoria" fazem sentido pra Marble (categorias de investimento/portfólio), mas pra advocacia sugiro repensar a paleta de destaque — cores muito saturadas (vermelho vivo) podem não combinar com a seriedade esperada de um escritório. Posso propor uma paleta alternativa quando formos montar o prompt.
