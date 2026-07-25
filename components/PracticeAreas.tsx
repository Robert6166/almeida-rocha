import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const AREAS = [
  {
    title: "Direito Empresarial",
    description:
      "Estruturação societária, contratos e prevenção de riscos para o seu negócio.",
    image: "/images/areas/empresarial.jpg",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 11h.01M15 11h.01M9 15h.01M15 15h.01"
      />
    ),
  },
  {
    title: "Direito Civil",
    description:
      "Contratos, responsabilidade civil e defesa de patrimônio com segurança jurídica.",
    image: "/images/areas/civel.jpg",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v18M5 7l-3 6a4 4 0 0 0 8 0l-3-6zM19 7l-3 6a4 4 0 0 0 8 0l-3-6zM5 7h14M9 21h6"
      />
    ),
  },
  {
    title: "Direito Trabalhista",
    description:
      "Consultoria preventiva e defesa em ações trabalhistas para empresas e empregados.",
    image: "/images/areas/trabalhista.jpg",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"
      />
    ),
  },
  {
    title: "Família e Sucessões",
    description:
      "Planejamento sucessório, inventários e questões de família com discrição e cuidado.",
    image: "/images/areas/familia.jpg",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21c-4-2.5-8-5.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 11c0 4.5-4 7.5-8 10z"
      />
    ),
  },
];

export default function PracticeAreas() {
  return (
    <section id="areas-de-atuacao" className="section-light py-24 sm:py-32">
      <div className="container-x">
        <FadeIn>
          <p className="eyebrow mb-4 text-dourado">O que fazemos</p>
        </FadeIn>
        <FadeIn delay={100}>
          <h2 className="max-w-2xl font-sora text-2xl font-light leading-tight tracking-wide sm:text-4xl">
            Áreas de <span className="font-bold">atuação</span>
          </h2>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area, index) => (
            <FadeIn key={area.title} delay={index * 100} variant="scale">
              <div className="clip-corner-lg group h-full overflow-hidden border border-grafite/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-grafite/80 via-grafite/10 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full border border-dourado/40 bg-grafite/60 backdrop-blur-sm">
                    <svg
                      className="h-7 w-7 text-dourado"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    >
                      {area.icon}
                    </svg>
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="font-sora text-lg font-normal tracking-wide">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-grafite/65">
                    {area.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
