"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { WordReveal } from "@/components/WordReveal";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { useParallax } from "@/hooks/useParallax";
import { CONTACT } from "@/lib/contact";

const STATS = [
  { value: 12, suffix: "+", label: "anos de atuação" },
  { value: 300, suffix: "+", label: "clientes atendidos" },
  { value: 5, suffix: ".0", label: "avaliação no Google" },
];

function Stat({ value, suffix, label }: (typeof STATS)[number]) {
  const counter = useAnimatedCounter(value, true);
  return (
    <div>
      <div className="font-display text-3xl font-bold text-offwhite sm:text-4xl">
        {counter}
        <span className="text-dourado">{suffix}</span>
      </div>
      <p className="mt-1 text-xs text-offwhite/60 sm:text-sm">{label}</p>
    </div>
  );
}

export default function Hero() {
  const bgRef = useParallax<HTMLDivElement>(6);

  return (
    <section
      id="inicio"
      className="section-dark relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <div ref={bgRef} className="absolute -top-[6%] left-0 right-0 h-[112%]">
        {/* Mobile */}
        <Image
          src="/images/hero/hero-mobile.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:hidden"
        />
        {/* Desktop */}
        <Image
          src="/images/hero/hero-desktop.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center lg:block"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #0F1822 0%, rgba(15,24,34,0.85) 35%, rgba(15,24,34,0.35) 65%, rgba(15,24,34,0.15) 100%), linear-gradient(0deg, rgba(15,24,34,0.55) 0%, transparent 30%)",
        }}
        aria-hidden="true"
      />

      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]" aria-hidden="true">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      <div className="container-x relative">
        <div className="max-w-3xl">
          <FadeIn variant="pop">
            <p className="eyebrow mb-6">Advocacia Cívil · Trabalhista · Família</p>
          </FadeIn>

          <h1 className="text-balance font-display text-3xl font-light leading-tight tracking-wide text-offwhite sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-[1.1]">
            <WordReveal text="Assessoria jurídica que resolve com" />{" "}
            <WordReveal text="clareza e transparência" className="font-bold text-dourado" delay={0.3} />
          </h1>

          <FadeIn delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-offwhite/70 sm:text-lg">
              Atendimento próximo, linguagem acessível e acompanhamento
              constante em cada etapa do seu processo.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-10">
              <a
                href={`https://wa.me/${CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Fale agora com um advogado
              </a>
            </div>
          </FadeIn>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8 sm:gap-14">
            {STATS.map((stat, i) => (
              <FadeIn key={stat.label} variant="pop" delay={400 + i * 90}>
                <Stat {...stat} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
