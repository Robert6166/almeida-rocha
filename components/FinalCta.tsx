import FadeIn from "@/components/FadeIn";
import { CONTACT } from "@/lib/contact";

export default function FinalCta() {
  return (
    <section id="contato" className="section-dark pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-x flex flex-col items-center text-center">
        <FadeIn>
          <h2 className="max-w-2xl font-display text-3xl font-light leading-tight tracking-wide sm:text-5xl">
            Ainda com <span className="font-bold text-dourado">dúvidas</span>{" "}
            sobre seu caso?
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-offwhite/65 sm:text-base">
            Entre em contato e receba uma orientação inicial sem compromisso.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10">
            <a
              href={`https://wa.me/${CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Falar no WhatsApp
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
