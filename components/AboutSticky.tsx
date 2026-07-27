import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { SectionBlob } from "@/components/SectionBlob";
import { CONTACT, LAWYER } from "@/lib/contact";

export default function AboutSticky() {
  return (
    <section id="escritorio" className="section-dark py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left column: scrolling text */}
          <div className="relative">
            <SectionBlob className="-left-16 -top-16 h-72 w-72 blur-2xl" />
            <FadeIn>
              <p className="eyebrow mb-4">O escritório</p>
            </FadeIn>
            <FadeIn delay={100}>
              <h2 className="relative font-sora text-2xl font-light leading-tight tracking-wide sm:text-4xl">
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
              <blockquote className="mt-6 border-l-2 border-dourado/40 pl-5 text-base italic leading-relaxed text-offwhite/70 sm:text-lg">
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
              <div className="mt-8">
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

          {/* Right column: sticky media on desktop, static on mobile */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <FadeIn delay={150}>
              <div className="clip-corner-lg relative aspect-[4/5] overflow-hidden border border-white/10">
                <Image
                  src="/images/about/socios.jpg"
                  alt={`${LAWYER.name}, advogado responsável`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-grafite/85 via-grafite/5 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-white/10 bg-grafite/70 px-4 py-3 backdrop-blur-sm">
                  <span className="text-xs text-offwhite/70">{LAWYER.name}</span>
                  <span className="font-sora text-xs font-light tracking-wide text-dourado">
                    OAB/GO {LAWYER.oabNumber}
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
