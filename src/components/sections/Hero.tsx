"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SITE, TRUST_PILLS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { TrustPill } from "@/components/ui/TrustPill";
import { HeroGlobeFallback } from "@/components/three/HeroGlobeFallback";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useMounted } from "@/hooks/useMounted";

const HeroGlobe = dynamic(
  () =>
    import("@/components/sections/HeroGlobe").then((m) => m.HeroGlobe),
  { ssr: false, loading: () => <HeroGlobeFallback /> },
);

export function Hero() {
  const mounted = useMounted();
  const reduced = usePrefersReducedMotion();
  const mobile = useIsMobile();
  const show3D = mounted && !reduced && !mobile;

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden hero-gradient batik-pattern"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pt-28 pb-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="z-10 flex flex-col justify-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm font-medium uppercase tracking-widest text-brand"
          >
            Cross-border payments, reimagined
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {SITE.tagline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-xl"
          >
            {SITE.description}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="#get-started" variant="primary">
              Get Started
            </Button>
            <Button href="#how-it-works" variant="secondary">
              See How It Works
            </Button>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap gap-3"
          >
            {TRUST_PILLS.map((pill, i) => (
              <TrustPill key={pill} index={i}>
                {pill}
              </TrustPill>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[360px] overflow-hidden lg:h-[min(70vh,560px)]"
        >
          {show3D ? <HeroGlobe /> : <HeroGlobeFallback />}
        </motion.div>
      </div>
    </section>
  );
}
