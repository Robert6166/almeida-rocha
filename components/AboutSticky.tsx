import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const DIFERENCIAIS = [
  "Mais de 20 anos de atuação consolidada",
  "Equipe multidisciplinar por área do direito",
  "Atendimento direto com os sócios responsáveis",
  "Comunicação clara sobre cada etapa do processo",
];

export default function AboutSticky() {
  return (
    <section id="escritorio" className="section-dark py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left column: scrolling text */}
          <div>
            <FadeIn>
              <p className="eyebrow mb-4">O escritório</p>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="font-sora text-2xl font-light leading-tight tracking-wide sm:text-4xl">
                Tradição jurídica com <span className="font-bold">visão contemporânea</span>
              </h2>
            </FadeIn>

            <FadeIn delay={150}>
              <p className="mt-6 text-base leading-relaxed text-offwhite/70 sm:text-lg">
                Fundado por advogados com origem em bancas de referência,
                o Almeida &amp; Rocha nasceu para oferecer a empresas e
                famílias o mesmo padrão de rigor técnico das grandes
                estruturas, mas com a proximidade de um atendimento
                verdadeiramente personalizado.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-4 text-base leading-relaxed text-offwhite/70 sm:text-lg">
                Ao longo de mais de duas décadas, construímos uma atuação
                pautada por ética, discrição e resultados consistentes —
                acompanhando nossos clientes desde a prevenção de riscos
                até a defesa em processos complexos.
              </p>
            </FadeIn>

            <FadeIn delay={250}>
              <ul className="mt-10 space-y-4">
                {DIFERENCIAIS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-dourado/40 text-dourado">
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-sm text-offwhite/75 sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Right column: sticky media on desktop, static on mobile */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <FadeIn delay={150}>
              <div className="clip-corner-lg relative aspect-[4/5] overflow-hidden border border-white/10">
                <Image
                  src="/images/about/socios.jpg"
                  alt="Sócios do Almeida & Rocha em reunião na sede do escritório"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grafite/85 via-grafite/5 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/10 bg-grafite/70 px-4 py-3 backdrop-blur-sm">
                  <span className="text-xs text-offwhite/70">Sócios fundadores</span>
                  <span className="font-sora text-xs font-light tracking-wide text-dourado">
                    Desde 2003
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
