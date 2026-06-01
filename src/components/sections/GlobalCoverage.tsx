"use client";

import { CORRIDORS, STATS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function GlobalCoverage() {
  return (
    <section
      id="coverage"
      className="relative scroll-mt-24 bg-surface py-24 md:py-32 batik-pattern"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="03"
          eyebrow="Global coverage"
          title="Built globally, rooted in Southeast Asia."
          description="Deep corridors where it matters most — with the reach to scale worldwide."
        />
        <Reveal className="mt-16">
          <div className="mx-auto grid max-w-3xl gap-3">
            {CORRIDORS.map((corridor) => (
              <div
                key={corridor.id}
                className={cn(
                  "rounded-2xl border border-ink/5 bg-white p-5 shadow-sm transition-shadow hover:shadow-md",
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-ink">
                    {corridor.name}
                  </h3>
                  {corridor.highlight && (
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
                      Core
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted">
                  {corridor.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-16">
          <div className="grid grid-cols-2 gap-8 rounded-3xl border border-ink/5 bg-white p-8 md:grid-cols-4 md:p-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-bold tracking-tight text-brand md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
