"use client";

import { motion } from "framer-motion";
import { floatAnimation } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type TrustPillProps = {
  children: React.ReactNode;
  index?: number;
};

export function TrustPill({ children, index = 0 }: TrustPillProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.span
      className="inline-flex items-center rounded-full border border-ink/8 bg-white/90 px-4 py-2 text-xs font-medium text-ink/80 shadow-sm backdrop-blur-sm md:text-sm"
      animate={reduced ? undefined : floatAnimation}
      transition={{
        ...floatAnimation.transition,
        delay: index * 0.4,
      }}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </motion.span>
  );
}
