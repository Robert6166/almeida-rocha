"use client";

import { useEffect, useRef, useState } from "react";
import FadeIn from "@/components/FadeIn";

interface ResultStep {
  label: string;
  description: string;
  value: number;
  suffix: string;
}

const RESULTS: ResultStep[] = [
  {
    label: "Casos acompanhados",
    description:
      "Um histórico consistente de atuação em demandas empresariais, cíveis e trabalhistas.",
    value: 480,
    suffix: "+",
  },
  {
    label: "Taxa de êxito em acordos",
    description:
      "Priorizamos soluções negociadas que preservam o interesse e o tempo do cliente sempre que possível.",
    value: 92,
    suffix: "%",
  },
  {
    label: "Tempo médio de resposta",
    description:
      "Retorno ágil a cada contato, com acompanhamento próximo em todas as fases do processo.",
    value: 24,
    suffix: "h",
  },
];

function useAnimatedCounter(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frame: number;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active]);

  return value;
}

export default function ResultsSticky() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const active = RESULTS[activeIndex];
  const counter = useAnimatedCounter(active.value, true);

  return (
    <section className="section-light py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left column: scrolling text steps */}
          <div>
            <FadeIn>
              <p className="eyebrow mb-4 text-dourado">Resultados</p>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="max-w-xl font-sora text-2xl font-light leading-tight tracking-wide sm:text-4xl">
                Números que refletem <span className="font-bold">consistência</span>, não coincidência
              </h2>
            </FadeIn>

            <div className="mt-16 space-y-40 sm:space-y-56 lg:space-y-72">
              {RESULTS.map((step, index) => (
                <div
                  key={step.label}
                  ref={(node) => {
                    stepRefs.current[index] = node;
                  }}
                  data-index={index}
                  className="flex min-h-[1px] flex-col justify-center"
                >
                  <FadeIn>
                    <span className="font-sora text-sm font-bold text-dourado">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(RESULTS.length).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-sora text-xl font-light tracking-wide sm:text-2xl">
                      {step.label}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-grafite/65 sm:text-base">
                      {step.description}
                    </p>
                  </FadeIn>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: sticky counter card on desktop, static on mobile */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <div className="clip-corner-lg border border-grafite/10 bg-grafite p-10 text-offwhite sm:p-14">
              <span className="font-sora text-xs font-light uppercase tracking-[0.3em] text-dourado">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(RESULTS.length).padStart(2, "0")}
              </span>
              <div
                className="mt-6 font-sora text-6xl font-bold tabular-nums tracking-tight sm:text-7xl"
                aria-live="polite"
              >
                {counter}
                <span className="text-dourado">{active.suffix}</span>
              </div>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-offwhite/60">
                {active.label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
