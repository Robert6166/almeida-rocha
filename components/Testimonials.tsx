import FadeIn from "@/components/FadeIn";

const TESTIMONIALS = [
  {
    quote:
      "Conduziram uma negociação societária complexa com clareza em cada etapa. Nos sentimos amparados do início ao fim.",
    name: "R. Fontoura",
    context: "Diretor, empresa de tecnologia",
  },
  {
    quote:
      "Atendimento próximo e resposta rápida em um momento delicado da nossa família. Recomendo sem hesitar.",
    name: "M. Aguiar",
    context: "Cliente, planejamento sucessório",
  },
  {
    quote:
      "Profissionalismo raro. Explicações objetivas, sem promessas vazias, e um acompanhamento que fez a diferença.",
    name: "C. Bezerra",
    context: "Sócia, indústria de médio porte",
  },
];

export default function Testimonials() {
  return (
    <section className="section-dark py-24 sm:py-32">
      <div className="container-x">
        <FadeIn>
          <p className="eyebrow mb-4">Depoimentos</p>
        </FadeIn>
        <FadeIn delay={100}>
          <h2 className="max-w-xl font-sora text-2xl font-light leading-tight tracking-wide sm:text-4xl">
            O que dizem os clientes que <span className="font-bold">confiaram</span> sua causa a nós
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 100} variant="scale">
              <figure className="clip-corner-lg flex h-full flex-col justify-between border border-white/10 bg-white/[0.03] p-8">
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
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-offwhite">{testimonial.name}</p>
                  <p className="text-xs text-offwhite/50">{testimonial.context}</p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
