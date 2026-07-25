import FadeIn from "@/components/FadeIn";

export default function FinalCta() {
  return (
    <section id="contato" className="section-dark py-24 sm:py-32">
      <div className="container-x flex flex-col items-center text-center">
        <FadeIn>
          <h2 className="max-w-2xl font-sora text-3xl font-light leading-tight tracking-wide sm:text-5xl">
            Sua causa não pode <span className="font-bold text-dourado">esperar</span>.
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-offwhite/65 sm:text-base">
            Fale agora com a nossa equipe e entenda como podemos atuar no
            seu caso com a atenção que ele merece.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Falar no WhatsApp
            </a>
            <a href="tel:+551140028922" className="btn-outline">
              (11) 4002-8922
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
