"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 bg-surface py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="06"
          eyebrow="Social proof"
          title="Trusted by teams moving money worldwide."
          align="center"
          className="mx-auto"
        />
        <Reveal stagger className="mt-16">
          <motion.div
            className="grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
          >
            {TESTIMONIALS.map((t) => (
              <motion.div key={t.name} variants={fadeUp}>
                <GlassCard className="flex h-full flex-col">
                  <p className="flex-1 text-lg leading-relaxed text-ink/90">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-4 border-t border-ink/5 pt-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-ink">{t.name}</p>
                      <p className="text-sm text-muted">{t.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
