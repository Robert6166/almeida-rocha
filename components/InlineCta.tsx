import FadeIn from "@/components/FadeIn";
import { CONTACT } from "@/lib/contact";

export function InlineCta({
  text,
  cta,
  tone = "dark",
}: {
  text: string;
  cta: string;
  tone?: "dark" | "light";
}) {
  return (
    <section
      className={
        tone === "dark"
          ? "section-dark border-t border-white/10 py-10"
          : "section-light border-t border-grafite/10 py-10"
      }
    >
      <div className="container-x">
        <FadeIn className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <p
            className={
              tone === "dark"
                ? "font-display text-lg font-light tracking-wide text-offwhite sm:text-xl"
                : "font-display text-lg font-light tracking-wide text-grafite sm:text-xl"
            }
          >
            {text}
          </p>
          <a
            href={`https://wa.me/${CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            {cta}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
