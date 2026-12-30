import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { DroneOverlay } from "@/components/DroneOverlay";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { GearSection } from "@/components/GearSection";
import { DroneLockSection } from "@/components/DroneLockSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { SoftwareSection } from "@/components/SoftwareSection";
import { LandingSection } from "@/components/LandingSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Preloader />
      <Navbar />
      <DroneOverlay />
      <HeroSection />
      <IntroSection />
      <GearSection />
      <DroneLockSection />
      <SolutionsSection />
      <CapabilitiesSection />
      <SoftwareSection />
      <LandingSection />
      <Footer />
    </main>
  );
}
