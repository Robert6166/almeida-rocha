"use client";

import { useInView } from "@/hooks/useInView";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "span";
  variant?: "up" | "scale" | "pop";
}

const VARIANTS = {
  up: { base: "reveal", visible: "reveal-visible" },
  scale: { base: "reveal-scale", visible: "reveal-scale-visible" },
  pop: { base: "reveal-pop", visible: "reveal-pop-visible" },
} as const;

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  as = "div",
  variant = "up",
}: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const Tag = as as any;
  const { base, visible } = VARIANTS[variant];

  return (
    <Tag
      ref={ref}
      className={`${base} ${isInView ? visible : ""} ${className}`}
      style={{ transitionDelay: isInView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
