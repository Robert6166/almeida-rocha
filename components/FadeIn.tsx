"use client";

import { useInView } from "@/hooks/useInView";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  variant?: "up" | "scale";
}

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  as = "div",
  variant = "up",
}: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const Tag = as as any;
  const base = variant === "scale" ? "reveal-scale" : "reveal";
  const visible = variant === "scale" ? "reveal-scale-visible" : "reveal-visible";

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
