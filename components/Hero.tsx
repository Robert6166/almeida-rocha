import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="section-dark relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center] lg:object-center"
        />
      </div>

      {/* Legibility gradient over the photo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #0F1822 0%, rgba(15,24,34,0.85) 35%, rgba(15,24,34,0.35) 65%, rgba(15,24,34,0.15) 100%), linear-gradient(0deg, rgba(15,24,34,0.55) 0%, transparent 30%)",
        }}
        aria-hidden="true"
      />

      {/* Film grain */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]" aria-hidden="true">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      <div className="container-x relative">
        <div className="max-w-3xl">
          <FadeIn>
            <p className="eyebrow mb-6">
              Advocacia Empresarial · Civil · Trabalhista
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <h1 className="text-balance font-sora text-3xl font-light leading-tight tracking-wide text-offwhite sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-[1.1]">
              Escritório que aparece pequeno negocia pequeno. Sua causa
              merece quem a defende com <span className="font-bold text-dourado">peso</span>.
            </h1>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-offwhite/70 sm:text-lg">
              Presença institucional consolidada, atendimento personalizado
              em cada etapa do processo e resposta rápida às demandas do seu
              negócio ou da sua família.
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-10">
              <a href="#contato" className="btn-primary">
                Agendar consulta
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
