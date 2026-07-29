import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { CONTACT, LAWYER } from "@/lib/contact";

export default function AboutSticky() {
  return (
    <section
      id="escritorio"
      className="section-dark relative flex min-h-screen items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Background images */}
      <div className="absolute inset-0">
        {/* Mobile */}
        <Image
          src="/images/about/advogado-mobile.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center lg:hidden"
          loading="lazy"
        />
        {/* Desktop */}
        <Image
          src="/images/about/advogado-desktop.png"
          alt=""
          fill
          sizes="100vw"
          className="hidden object-cover object-center lg:block"
          loading="lazy"
        />
      </div>

      {/* Overlay for legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(15,24,34,0.72) 0%, rgba(15,24,34,0.85) 55%, rgba(15,24,34,0.92) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Centered text content */}
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="eyebrow mb-4">O escritório</p>
          </FadeIn>
          <FadeIn delay={100}>
            <h2 className="font-display text-2xl font-light leading-tight tracking-wide sm:text-4xl">
              Quem vai cuidar do <span className="font-bold">seu caso</span>
            </h2>
          </FadeIn>

          <FadeIn delay={150}>
            <p className="mt-6 text-base leading-relaxed text-offwhite/70 sm:text-lg">
              {LAWYER.name} atua há mais de {LAWYER.yearsOfPractice} anos no{" "}
              {LAWYER.area}, com foco em oferecer orientação clara e
              acompanhamento próximo em cada etapa do processo. Formado
              pela {LAWYER.university}, já atendeu centenas de casos com
              dedicação e transparência.
            </p>
          </FadeIn>

          <FadeIn delay={200}>
            <blockquote className="mx-auto mt-6 max-w-2xl text-base italic leading-relaxed text-offwhite/70 sm:text-lg">
              &ldquo;Acredito que todo cliente merece entender exatamente o
              que está acontecendo com seu processo, sem termos
              complicados ou promessas vazias. Meu trabalho é pautado por
              clareza, ética e proximidade — do primeiro contato até a
              resolução do seu caso.&rdquo;
            </blockquote>
          </FadeIn>

          <FadeIn delay={250}>
            <p className="mt-8 text-sm text-offwhite/60">
              OAB/GO nº {LAWYER.oabNumber} · {LAWYER.yearsOfPractice} anos
              de atuação · Especialista em {LAWYER.specialty}
            </p>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-8 flex justify-center">
              <a
                href={`https://wa.me/${CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Quer conversar diretamente comigo sobre seu caso?
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
