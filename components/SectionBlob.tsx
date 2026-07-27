"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Abstract organic shape that rotates continuously as its section scrolls
// through the viewport — the decorative "blob behind the heading" motif
// from the reference site, done in SVG instead of <canvas> since the shape
// itself is static (only its rotation animates), so a canvas render pass
// isn't needed.
export function SectionBlob({
  className = "",
  color = "#C9A86A",
}: {
  className?: string;
  color?: string;
}) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const trigger = ScrollTrigger.create({
      trigger: el.parentElement ?? el,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        gsap.set(el, { rotate: -40 + self.progress * 80 });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={`pointer-events-none absolute ${className}`}
      style={{ willChange: "transform" }}
    >
      <path
        d="M45.6,-58.3C58.6,-49.6,68.3,-34.9,71.9,-18.7C75.5,-2.5,73,15.2,64.6,29.4C56.2,43.6,41.9,54.3,25.9,61.1C9.9,67.9,-7.8,70.8,-24.1,66.6C-40.4,62.4,-55.3,51.1,-63.6,36.2C-71.9,21.3,-73.6,2.8,-69.6,-13.8C-65.6,-30.4,-55.9,-45.1,-42.6,-53.9C-29.3,-62.7,-14.6,-65.6,1.6,-67.6C17.9,-69.7,35.7,-70.9,45.6,-58.3Z"
        transform="translate(100 100)"
        fill={color}
        fillOpacity={0.12}
      />
    </svg>
  );
}
