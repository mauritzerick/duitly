import Link from "next/link";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
  light?: boolean;
};

export function Wordmark({ className, light = false }: WordmarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-baseline gap-0.5 font-semibold tracking-tight",
        light ? "text-white" : "text-ink",
        className,
      )}
      aria-label="Duitly home"
    >
      <span className="text-xl">Duitly</span>
      <span
        className={cn(
          "text-sm font-normal",
          light ? "text-white/70" : "text-muted",
        )}
      >
        .com
      </span>
    </Link>
  );
}
