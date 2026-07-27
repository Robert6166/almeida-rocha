# Prompt avançado — Redesign Almeida & Rocha Advocacia

## Objetivo

Reconstruir o site institucional do escritório Almeida & Rocha do zero, aplicando
o padrão visual e técnico extraído do site de referência **Marble**
(ver [design-system.md](./design-system.md)), adaptado para o conteúdo jurídico
abaixo. Prioridade: transmitir seriedade + acessibilidade (não engessado),
com scroll-linked animations premium.

## Stack técnica

- Next.js (App Router) + TypeScript + Tailwind CSS — mantendo a base já existente do projeto
- **Lenis** para o motor de smooth-scroll (o mesmo padrão do site de referência: scroll
  nativo continua acontecendo, mas cada seção é reposicionada via `transform` calculado
  a partir do progresso real do scroll)
- **GSAP + ScrollTrigger**, integrado ao Lenis via `lenis.on('scroll', ScrollTrigger.update)`
  (padrão oficial recomendado pela GSAP para trabalhar junto com Lenis)
- Fontes: substitutas gratuitas via `next/font/google` no lugar das pagas do original
  — heading: **Clash Display** ou **General Sans**; corpo: **Inter**

## Design tokens (resumo — detalhe completo em design-system.md)

```ts
colors: {
  black: "#000000",
  anthracite: "#0e0e0e",
  "grey-light": "#f4f4f4",
  grey: "#9c9c9c",
  "grey-medium": "#4f4f4f",
  "grey-dark": "#262626",
  gold: "#C9A86A",       // cor de destaque única do projeto original — mantida
                          // no lugar das 3 cores (vermelho/azul/roxo) do Marble,
                          // que soam agressivas demais para advocacia
}
```

- Easings assinatura: `cubic-bezier(0.16,1.08,0.38,0.98)` (entradas/hover — leve overshoot),
  `cubic-bezier(0.26,1.04,0.54,1)` (cor/background), `cubic-bezier(0.77,0,0.175,1)` (saídas)
- Border-radius: `.8rem` em cards, formato pill em botões/badges
- Reveal de palavra "de dentro pra fora" (`translate(100%,100%) → translate(0,0)` dentro
  de um `overflow: clip`), desativado em mobile
- Blob abstrato em canvas/SVG (2D, não precisa de WebGL) rotacionando atrás de cada
  H2 de seção conforme o scroll

## Estrutura de seções e conteúdo

### 1. Hero

- **Headline:** "Assessoria jurídica que resolve com clareza e transparência" — usar o
  `WordReveal`/reveal de palavra no estilo Marble
- **Subheadline:** "Atendimento próximo, linguagem acessível e acompanhamento constante
  em cada etapa do seu processo."
- **Números em destaque** (estilo "stat row", 3 itens lado a lado):
  - +12 anos de atuação
  - +300 clientes atendidos
  - Avaliação 5.0 no Google
- **CTA primário:** "Fale agora com um advogado" → link WhatsApp

### 2. Apresentação do Advogado

- **Título:** "Quem vai cuidar do seu caso"
- **Texto institucional** (usar como padrão, com placeholders):
  > [Nome do Advogado] atua há mais de [X] anos no [Direito Trabalhista/Cível/Família],
  > com foco em oferecer orientação clara e acompanhamento próximo em cada etapa do
  > processo. Formado pela [Universidade], já atendeu centenas de casos com dedicação
  > e transparência.
- **Texto pessoal** (variante mais próxima, pode ser usada como citação/aspas do próprio advogado):
  > "Acredito que todo cliente merece entender exatamente o que está acontecendo com
  > seu processo, sem termos complicados ou promessas vazias. Meu trabalho é pautado
  > por clareza, ética e proximidade — do primeiro contato até a resolução do seu caso."
- **Credenciais:** OAB/GO nº [000000] · [X] anos de atuação · Especialista em [área]
- **CTA:** "Quer conversar diretamente comigo sobre seu caso?" → Fale no WhatsApp

### 3. Áreas de Atuação

- **Título:** "Como podemos ajudar"
- 3 cards (reaproveitando o sistema de badge/pill do Marble, mas com a cor dourada
  única do projeto em vez das 3 cores originais):
  - **Direito Trabalhista** — Orientação em questões de rescisão, verbas trabalhistas
    e ações contra irregularidades no vínculo empregatício.
  - **Direito Cível** — Suporte em contratos, cobranças, indenizações e questões
    patrimoniais do dia a dia.
  - **Direito de Família** — Acompanhamento em divórcio, pensão alimentícia e guarda,
    com atenção ao momento delicado de cada cliente.

### 4. Prova Social

- **Título:** "O que dizem sobre o atendimento"
- 3 depoimentos (carrossel ou grid estático):
  1. "Fui muito bem orientado durante todo o processo. Explicações claras e retorno
     rápido em cada dúvida."
  2. "Atendimento humano e transparente. Me senti seguro em cada etapa do meu caso."
  3. "Profissionalismo e agilidade do início ao fim. Recomendo para quem busca
     clareza jurídica."

### 5. CTAs intermediários (distribuir entre seções, não só no fim)

- "Tire suas dúvidas sem compromisso" → Fale no WhatsApp
- "Atendimento rápido e sem burocracia" → Chamar agora
- "Está com uma dúvida jurídica? Fale direto com o escritório" → WhatsApp

### 6. Rodapé / CTA final

- "Ainda com dúvidas sobre seu caso?"
- "Entre em contato e receba uma orientação inicial sem compromisso."
- Botão: "Falar no WhatsApp"

## Padrões de animação a implementar (por seção)

| Seção | Animação |
|---|---|
| Hero | Reveal de palavra na headline; stat row com contador animado (0 → 12, 0 → 300) ao entrar na viewport |
| Apresentação | Seção pinada (sticky) enquanto foto/credenciais do advogado revelam em sequência — reaproveitando o padrão de scroll fixo que já construímos no rs-portfolio |
| Áreas de Atuação | Cards com stagger de entrada + blob rotacionando atrás do H2 "Como podemos ajudar" |
| Prova Social | Depoimentos com fade/slide + aspas estilizadas (`::before { content: "\201C" }`) |
| CTAs intermediários | Botão pill com hover invertendo cor (fundo↔texto), curva `cubic-bezier(.26,1.04,.54,1)` |
| Geral | Smooth-scroll via Lenis rodando em toda a página |

## Placeholders pendentes (preencher antes de publicar)

- [ ] Nome do advogado responsável
- [ ] Área de especialização principal (Trabalhista / Cível / Família — ou "geral")
- [ ] Anos de atuação (X)
- [ ] Universidade de formação
- [ ] Número da OAB/GO
- [ ] Número real de WhatsApp do escritório
- [ ] Foto real do advogado (as seções usam painel estilizado por enquanto)
