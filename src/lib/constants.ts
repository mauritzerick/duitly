export const SITE = {
  name: "Duitly",
  domain: "duitly.com",
  tagline: "Move Money Globally. Effortlessly.",
  description:
    "Fast, transparent, global money movement built for modern businesses and individuals.",
} as const;

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage" },
  { label: "Why Duitly", href: "#why-duitly" },
  { label: "Security", href: "#security" },
] as const;

export const SECTIONS = [
  { id: "hero", number: "01", label: "Home" },
  { id: "how-it-works", number: "02", label: "How" },
  { id: "coverage", number: "03", label: "Coverage" },
  { id: "why-duitly", number: "04", label: "Why" },
  { id: "security", number: "05", label: "Trust" },
  { id: "testimonials", number: "06", label: "Proof" },
  { id: "get-started", number: "07", label: "Start" },
] as const;

export const TRUST_PILLS = [
  "Fast settlement",
  "Global coverage",
  "Transparent fees",
  "Secure infrastructure",
] as const;

export const STEPS = [
  {
    number: "01",
    title: "Send",
    description:
      "Enter amount and recipient details. Choose your currency and corridor in seconds.",
    icon: "send" as const,
  },
  {
    number: "02",
    title: "Convert",
    description:
      "Mid-market rates with full fee transparency. No hidden spreads, ever.",
    icon: "convert" as const,
  },
  {
    number: "03",
    title: "Receive",
    description:
      "Funds arrive fast via local rails and global networks your recipients trust.",
    icon: "receive" as const,
  },
] as const;

export const CORRIDORS = [
  {
    id: "indonesia",
    name: "Indonesia",
    description: "Deep local rails across archipelago and major cities.",
    highlight: true,
  },
  {
    id: "asia",
    name: "Asia Pacific",
    description: "Singapore, Malaysia, Philippines, Thailand, and beyond.",
    highlight: true,
  },
  {
    id: "europe",
    name: "Europe",
    description: "SEPA and major corridors across the EU and UK.",
    highlight: false,
  },
  {
    id: "australia",
    name: "Australia",
    description: "Fast AUD settlement with transparent pricing.",
    highlight: false,
  },
  {
    id: "global",
    name: "Global",
    description: "Expanding corridors across Americas, Africa, and MENA.",
    highlight: false,
  },
] as const;

export const FEATURES = [
  {
    title: "Fast Transfers",
    description:
      "Settlement in hours, not days. Optimized routing across local and global rails.",
    icon: "zap" as const,
  },
  {
    title: "Transparent Pricing",
    description:
      "See every fee upfront. Mid-market rates with no hidden margins.",
    icon: "eye" as const,
  },
  {
    title: "Secure Infrastructure",
    description:
      "Bank-grade encryption, continuous monitoring, and fraud prevention.",
    icon: "shield" as const,
  },
  {
    title: "Local + Global Rails",
    description:
      "Best of both worlds — deep Southeast Asia coverage with worldwide reach.",
    icon: "globe" as const,
  },
  {
    title: "Multi-currency",
    description:
      "Hold, convert, and send in 40+ currencies from a single platform.",
    icon: "coins" as const,
  },
] as const;

export const TRUST_ITEMS = [
  {
    title: "Encryption",
    description: "AES-256 at rest and TLS 1.3 in transit for every transaction.",
    icon: "lock" as const,
  },
  {
    title: "Compliance",
    description: "Built for regulated markets with KYC/AML at the core.",
    icon: "badge" as const,
  },
  {
    title: "Reliability",
    description: "99.9% uptime SLA with redundant global infrastructure.",
    icon: "activity" as const,
  },
  {
    title: "Enterprise-grade",
    description: "APIs and controls designed for scaling businesses.",
    icon: "building" as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "We moved our cross-border payroll to Duitly and cut settlement time in half. The pricing clarity alone was worth the switch.",
    name: "Sarah Chen",
    role: "Founder, NovaPay Asia",
    initials: "SC",
  },
  {
    quote:
      "As a freelancer working across three continents, I finally have one place to send money home without guessing the final amount.",
    name: "Marcus Okonkwo",
    role: "Product Designer",
    initials: "MO",
  },
  {
    quote:
      "Our finance team needed enterprise controls without enterprise friction. Duitly delivered both from day one.",
    name: "Elena Vasquez",
    role: "CFO, Meridian Labs",
    initials: "EV",
  },
] as const;

export const STATS = [
  { value: "40+", label: "Currencies" },
  { value: "<4h", label: "Avg. settlement" },
  { value: "50+", label: "Corridors" },
  { value: "0", label: "Hidden fees" },
] as const;

/** Lat/lng pairs for globe arc lines */
export const TRANSFER_ARCS = [
  { from: [-6.2, 106.8], to: [1.35, 103.8] }, // Jakarta → Singapore
  { from: [-6.2, 106.8], to: [51.5, -0.12] }, // Jakarta → London
  { from: [-6.2, 106.8], to: [-33.87, 151.21] }, // Jakarta → Sydney
  { from: [1.35, 103.8], to: [35.68, 139.69] }, // Singapore → Tokyo
  { from: [51.5, -0.12], to: [40.71, -74.01] }, // London → NYC
] as const;
