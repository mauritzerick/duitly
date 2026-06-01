import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { GlobalCoverage } from "@/components/sections/GlobalCoverage";
import { WhyDuitly } from "@/components/sections/WhyDuitly";
import { TrustSecurity } from "@/components/sections/TrustSecurity";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <GlobalCoverage />
      <WhyDuitly />
      <TrustSecurity />
      <Testimonials />
      <FinalCTA />
    </main>
  );
}
