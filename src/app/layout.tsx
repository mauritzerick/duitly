import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { SectionNav } from "@/components/layout/SectionNav";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://duitly.com"),
  title: "Duitly — Move Money Globally. Effortlessly.",
  description: SITE.description,
  keywords: [
    "cross-border payments",
    "remittance",
    "fintech",
    "Indonesia",
    "Southeast Asia",
    "money transfer",
  ],
  authors: [{ name: "Duitly" }],
  openGraph: {
    title: "Duitly — Move Money Globally. Effortlessly.",
    description: SITE.description,
    url: "https://duitly.com",
    siteName: "Duitly",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duitly — Move Money Globally. Effortlessly.",
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Duitly",
      url: "https://duitly.com",
      description: SITE.description,
    },
    {
      "@type": "WebSite",
      name: "Duitly",
      url: "https://duitly.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full font-sans antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>
          <Header />
          <SectionNav />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
