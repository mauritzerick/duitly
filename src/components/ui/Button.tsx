"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  const variants = {
    primary:
      "bg-brand text-white shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/25",
    secondary:
      "border border-ink/10 bg-white/80 text-ink backdrop-blur-sm hover:bg-white hover:border-ink/15",
    ghost: "text-ink/80 hover:text-ink hover:bg-ink/5",
  };

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link href={href} className={cn(base, variants[variant], className)}>
        {children}
      </Link>
    </motion.div>
  );
}
