"use client";

import React, { useRef } from "react";

interface SpotlightCardProps {
  as?: "div" | "article";
  className?: string;
  children: React.ReactNode;
}

export function SpotlightCard({
  as = "div",
  className = "",
  children,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
  };

  const Component = as;

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement & HTMLElement>}
      onMouseMove={handleMouseMove}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(59, 130, 246, 0.14), transparent 65%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </Component>
  );
}
