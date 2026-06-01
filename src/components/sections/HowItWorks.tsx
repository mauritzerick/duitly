"use client";

import {
  ArrowRightLeft,
  Send,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import { STEPS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = {
  send: Send,
  convert: ArrowRightLeft,
  receive: Wallet,
} as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="02"
          eyebrow="How Duitly works"
          title="Three steps. Zero friction."
          description="Send, convert, and receive across borders with clarity at every step."
        />
        <Reveal stagger className="mt-16">
          <motion.div
            className="grid gap-6 md:grid-cols-3 md:gap-8"
            variants={staggerContainer}
          >
            {STEPS.map((step) => {
              const Icon = ICONS[step.icon];
              return (
                <motion.div key={step.number} variants={fadeUp}>
                  <GlassCard arch className="h-full">
                    <span className="section-number text-4xl font-bold text-brand/20">
                      {step.number}
                    </span>
                    <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
                      <Icon className="h-6 w-6 text-brand" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
