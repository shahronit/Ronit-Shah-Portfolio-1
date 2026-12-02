import { HeroSection } from "@/components/sections/hero";
import { HomeQuickNav } from "@/components/sections/home-quick-nav";
import { Portfolio3DShowcase } from "@/components/sections/portfolio-3d-showcase";
import { HomeSpotlight } from "@/components/sections/home-spotlight";
import { HomeCta } from "@/components/sections/home-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeQuickNav />
      <Portfolio3DShowcase />
      <HomeSpotlight />
      <HomeCta />
    </>
  );
}