"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
      aria-label="Section progress"
    >
      {SECTIONS.map(({ id, number, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={cn(
            "group flex items-center gap-3 text-right transition-opacity",
            active === id ? "opacity-100" : "opacity-40 hover:opacity-70",
          )}
          aria-label={label}
          aria-current={active === id ? "true" : undefined}
        >
          <span className="text-[10px] font-medium tracking-widest text-muted opacity-0 transition-opacity group-hover:opacity-100">
            {label}
          </span>
          <span
            className={cn(
              "section-number text-xs font-semibold",
              active === id ? "text-brand" : "text-ink/50",
            )}
          >
            {number}
          </span>
        </a>
      ))}
    </nav>
  );
}
