import FadeIn from "@/components/FadeIn";
import { SectionBlob } from "@/components/SectionBlob";

const TESTIMONIALS = [
  {
    quote:
      "Fui muito bem orientado durante todo o processo. Explicações claras e retorno rápido em cada dúvida.",
  },
  {
    quote:
      "Atendimento humano e transparente. Me senti seguro em cada etapa do meu caso.",
  },
  {
    quote:
      "Profissionalismo e agilidade do início ao fim. Recomendo para quem busca clareza jurídica.",
  },
];

export default function Testimonials() {
  return (
    <section className="section-dark py-24 sm:py-32">
      <div className="container-x relative">
        <SectionBlob className="-left-16 -top-10 h-72 w-72 blur-2xl" />
        <FadeIn>
          <p className="relative eyebrow mb-4">Depoimentos</p>
        </FadeIn>
        <FadeIn delay={100}>
          <h2 className="relative max-w-xl font-display text-2xl font-light leading-tight tracking-wide sm:text-4xl">
            O que dizem sobre o <span className="font-bold">atendimento</span>
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <FadeIn key={testimonial.quote} delay={index * 90} variant="scale">
              <figure className="clip-corner-lg hover-lift flex h-full flex-col justify-between border border-white/10 bg-white/[0.03] p-8 hover:border-dourado/25 hover:bg-white/[0.05]">
                <svg
                  className="h-7 w-7 text-dourado/60"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H4.6A2.6 2.6 0 0 1 7.17 8.6V6zm11 0A5.17 5.17 0 0 0 13 11.17V18h6.83v-6.83H15.6A2.6 2.6 0 0 1 18.17 8.6V6z" />
                </svg>
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-offwhite/80 sm:text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
