import { BrandAssetsSection } from "@/components/home/BrandAssetsSection";
import { CampusNetworkSection } from "@/components/home/CampusNetworkSection";
import { CodeOfConductSection } from "@/components/home/CodeOfConductSection";
import { HeroSection } from "@/components/home/HeroSection";
import { JoinSection } from "@/components/home/JoinSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { StoreEcosystemSection } from "@/components/home/StoreEcosystemSection";
import { TechFactSection } from "@/components/home/TechFactSection";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisionMissionSection />
      <PillarsSection />
      <ProgramsSection />
      <CampusNetworkSection />
      <TechFactSection />
      <CodeOfConductSection />
      <StoreEcosystemSection />
      <JoinSection />
      <BrandAssetsSection />
    </>
  );
}
