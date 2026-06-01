import { Wordmark } from "@/components/ui/Wordmark";

const FOOTER_LINKS = [
  { label: "Product", href: "#" },
  { label: "Security", href: "#security" },
  { label: "Legal", href: "#" },
  { label: "Contact", href: "#" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Built globally, rooted in Southeast Asia. Premium cross-border
              payments for modern businesses and individuals.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-4" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-ink/70 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-ink/5 pt-8 text-sm text-muted md:flex-row md:justify-between">
          <p>© 2026 Duitly.com. All rights reserved.</p>
          <p>Global money movement, simplified.</p>
        </div>
      </div>
    </footer>
  );
}
