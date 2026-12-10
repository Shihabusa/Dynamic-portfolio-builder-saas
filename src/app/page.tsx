import { Hero } from "@/components/landing/hero";
import { SiteHeader } from "@/components/landing/site-header";
import {
  FeaturesSection,
  FinalCta,
  HowItWorks,
  ThemesSection,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/landing/site-footer";

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <ThemesSection />
        <FeaturesSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
