"use client";

import { useEffect, useRef } from "react";

export function BackgroundDecorations() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const shapes = container.querySelectorAll<HTMLSpanElement>(".bg-shape");
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 0.03;
      const y = (e.clientY / window.innerHeight) * 0.03;
      shapes.forEach((shape, i) => {
        const factor = (i + 1) * 0.5;
        shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Cercle flou 1 — accent (orange) */}
      <span
        className="bg-shape absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "var(--color-accent)" }}
      />
      {/* Cercle flou 2 — accent-2 (jaune) */}
      <span
        className="bg-shape absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full opacity-[0.05] blur-3xl"
        style={{ background: "var(--color-accent-2)" }}
      />
      {/* Cercle flou 3 — secondary (violet) */}
      <span
        className="bg-shape absolute left-1/3 top-1/3 h-80 w-80 rounded-full opacity-[0.04] blur-3xl"
        style={{ background: "var(--color-secondary)" }}
      />
      {/* Petit cercle flou supplémentaire */}
      <span
        className="bg-shape absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full opacity-[0.04] blur-2xl"
        style={{ background: "var(--color-accent)" }}
      />
    </div>
  );
}
