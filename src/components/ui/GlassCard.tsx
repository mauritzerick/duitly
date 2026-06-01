"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  arch?: boolean;
};

export function GlassCard({ children, className, arch = false }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "glass-card p-6 md:p-8",
        arch && "arch-card",
        className,
      )}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}
