"use client";

import {
  Activity,
  BadgeCheck,
  Building2,
  Lock,
} from "lucide-react";
import { motion } from "framer-motion";
import { TRUST_ITEMS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = {
  lock: Lock,
  badge: BadgeCheck,
  activity: Activity,
  building: Building2,
} as const;

export function TrustSecurity() {
  return (
    <section
      id="security"
      className="relative scroll-mt-24 bg-ink py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="05"
          eyebrow="Trust & security"
          title="Enterprise-grade protection. Human-centered design."
          description="Your money and data deserve infrastructure built for regulated, global scale."
          className="[&_h2]:text-white [&_p]:text-white/60 [&_span]:text-brand"
        />
        <Reveal stagger className="mt-16">
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
          >
            {TRUST_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <Icon
                    className="h-8 w-8 text-brand"
                    strokeWidth={1.25}
                  />
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
