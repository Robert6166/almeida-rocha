const FOOTER_COLUMNS = [
  {
    title: "Áreas de Atuação",
    links: [
      { label: "Direito Empresarial", href: "#areas-de-atuacao" },
      { label: "Direito Civil", href: "#areas-de-atuacao" },
      { label: "Direito Trabalhista", href: "#areas-de-atuacao" },
      { label: "Família e Sucessões", href: "#areas-de-atuacao" },
    ],
  },
  {
    title: "Escritório",
    links: [
      { label: "Sobre nós", href: "#escritorio" },
      { label: "Resultados", href: "#escritorio" },
      { label: "Contato", href: "#contato" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Política de Privacidade", href: "#" },
      { label: "Termos de Uso", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="section-dark border-t border-white/10 pt-16 pb-10">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-sora text-lg font-light tracking-wide text-offwhite">
              Almeida <span className="text-dourado">&amp;</span> Rocha
              <span className="block text-xs font-inter font-normal tracking-normal text-offwhite/50">
                Advogados Associados
              </span>
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-offwhite/60">
              <p>OAB/SP nº 000.000</p>
              <p>Av. Paulista, 1000 — 12º andar, São Paulo/SP</p>
              <p>(11) 4002-8922</p>
              <p>contato@almeidarocha.adv.br</p>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-dourado">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-offwhite/60 transition-colors duration-300 hover:text-offwhite"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-offwhite/40">
            Publicidade de advocacia em conformidade com o Provimento nº
            94/2000 do Conselho Federal da OAB. As informações contidas
            neste site têm caráter meramente informativo e não constituem
            garantia de resultado, tampouco relação de causa e efeito entre
            a contratação de nossos serviços e o desfecho de qualquer
            demanda.
          </p>
          <p className="mt-6 text-xs text-offwhite/35">
            © {new Date().getFullYear()} Almeida &amp; Rocha Advogados
            Associados. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
