"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section
      id="get-started"
      className="relative scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(214,40,40,0.08) 0%, rgba(255,247,237,0.9) 50%, #FAFAF9 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(214,40,40,0.2) 0%, transparent 70%)",
          clipPath: "ellipse(50% 60% at 50% 50%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="section-number text-sm font-medium tracking-widest text-brand"
        >
          07
        </motion.span>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-4 text-4xl font-bold tracking-tight text-ink md:text-5xl lg:text-6xl"
        >
          Global money movement, simplified.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-6 text-lg text-muted md:text-xl"
        >
          Join businesses and individuals who trust Duitly for fast,
          transparent cross-border payments.
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button href="#get-started" variant="primary" className="px-10">
            Start with Duitly
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
