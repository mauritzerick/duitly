"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Coins,
  Eye,
  Globe,
  Shield,
  Zap,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useMounted } from "@/hooks/useMounted";

const WhyParticles = dynamic(
  () =>
    import("@/components/sections/WhyParticles").then((m) => m.WhyParticles),
  { ssr: false },
);

const ICONS = {
  zap: Zap,
  eye: Eye,
  shield: Shield,
  globe: Globe,
  coins: Coins,
} as const;

export function WhyDuitly() {
  const mounted = useMounted();
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const show3D = mounted && !reduced && !mobile;

  return (
    <section
      id="why-duitly"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:py-32"
    >
      {show3D && (
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <WhyParticles />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          number="04"
          eyebrow="Why Duitly"
          title="Everything you need to move money with confidence."
        />
        <Reveal stagger className="mt-16">
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
          >
            {FEATURES.map((feature, i) => {
              const Icon = ICONS[feature.icon];
              const wide = i === 0 || i === 3;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  className={wide ? "sm:col-span-2 lg:col-span-1" : ""}
                >
                  <GlassCard arch className="h-full">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
                      <Icon
                        className="h-5 w-5 text-brand"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-muted leading-relaxed">
                      {feature.description}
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
