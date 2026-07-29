"use client";

import { useState } from "react";
import BalanceMark from "@/components/BalanceMark";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Áreas de Atuação", href: "#areas-de-atuacao" },
  { label: "Escritório", href: "#escritorio" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 sm:top-6 z-50 px-4 sm:px-6">
      <nav
        className="mx-auto flex w-full max-w-content items-center justify-between rounded-full border border-white/10 bg-grafite/90 px-5 py-3 shadow-lg shadow-black/20 backdrop-blur-md sm:px-6"
        aria-label="Navegação principal"
      >
        <a href="#inicio" className="flex shrink-0 items-center gap-3 font-display text-lg font-light tracking-wide text-offwhite">
          <BalanceMark />
          Almeida <span className="font-bold text-dourado">&amp;</span> Rocha
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-offwhite/80 transition-colors duration-300 hover:text-dourado"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="clip-corner hidden shrink-0 bg-dourado px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-grafite transition-[color,background-color,transform] duration-300 will-change-transform hover:bg-offwhite hover:scale-[1.03] active:scale-[0.97] md:inline-flex"
        >
          Fale com um advogado
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-offwhite md:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-offwhite transition-transform duration-300 ${
                isOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-offwhite transition-opacity duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-offwhite transition-transform duration-300 ${
                isOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`mx-auto mt-2 w-full max-w-content overflow-hidden rounded-3xl border border-white/10 bg-grafite/95 backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2.5 text-base font-medium text-offwhite/85 transition-colors duration-300 hover:text-dourado"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contato"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full"
            >
              Fale com um advogado
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
