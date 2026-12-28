import type { Metadata } from "next";
import { BrandAssetsSection } from "@/components/home/BrandAssetsSection";
import { CodeOfConductSection } from "@/components/home/CodeOfConductSection";
import { HeroSection } from "@/components/home/HeroSection";
import { JoinSection } from "@/components/home/JoinSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { StoreEcosystemSection } from "@/components/home/StoreEcosystemSection";
import { TechFactSection } from "@/components/home/TechFactSection";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";

export const metadata: Metadata = {
  title: "Botify Bangladesh — Nationwide Polytechnic Robotics Network",
  description:
    "100% Non-Political, Free, Hands-On Polytechnic Robotics, Electronics & Practical Engineering Community across Bangladesh. Learn • Build • Lead.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisionMissionSection />
      <PillarsSection />
      <ProgramsSection />
      <TechFactSection />
      <CodeOfConductSection />
      <StoreEcosystemSection />
      <JoinSection />
      <BrandAssetsSection />
    </>
  );
}
