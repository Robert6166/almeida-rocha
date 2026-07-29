"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Subtle parallax + intro reveal for a background/media element.
 * - Intro: opacity 0 → 1, translateY 30px → 0 (easeOutExpo).
 * - Scroll: gentle vertical parallax (yPercent), scrubbed.
 * GPU-only (transform/opacity). Disabled under prefers-reduced-motion.
 * The element should be oversized (e.g. h-[112%] -top-[6%]) so the
 * parallax movement never exposes the section background.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  strength = 6,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = el.closest("section") ?? el.parentElement;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out" },
      );

      gsap.to(el, {
        yPercent: strength,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [strength]);

  return ref;
}
