"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Word-by-word reveal in the "from within" style: each word starts
// translated down-and-right inside its own clipped box and settles into
// place, rather than sliding in from outside the viewport. Disabled on
// mobile to match the reference pattern (kept static there).
export function WordReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "span";
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const words = el.querySelectorAll<HTMLSpanElement>("[data-word]");
    gsap.fromTo(
      words,
      { xPercent: 100, yPercent: 100 },
      {
        xPercent: 0,
        yPercent: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.04,
        delay,
      },
    );
  }, [delay]);

  return (
    <Tag ref={containerRef as never} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden">
          <span data-word className="inline-block">
            {word}
            {i < text.split(" ").length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
