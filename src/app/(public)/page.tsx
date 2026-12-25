import prisma from "@/lib/prisma";
import {
  DEFAULT_CAMPUSES,
  type PublicCampusItem,
} from "@/lib/default-campuses";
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

export const dynamic = "force-dynamic";

async function getActiveCampuses(): Promise<PublicCampusItem[]> {
  try {
    const rows = await prisma.campus.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
      include: {
        representatives: {
          where: { isActive: true },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (rows.length === 0) {
      return DEFAULT_CAMPUSES;
    }

    return rows.map((row, idx) => {
      const coord = row.representatives.find((r) => r.role === "COORDINATOR");
      const assist = row.representatives.find((r) => r.role === "ASSISTANT");
      const coordinator = coord?.name ?? "—";
      const assistant = assist?.name ?? null;

      return {
        code: row.code,
        nameBn: row.nameBn,
        nameEn: row.nameEn,
        coordinator,
        coordinatorBn: Boolean(coord?.nameBn),
        assistant,
        assistantBnPrefix: assist?.nameBn ?? undefined,
        searchKeywords: `${row.code} ${row.nameEn} ${row.nameBn} ${coordinator} ${assistant ?? ""}`.toLowerCase(),
        cool: idx % 2 === 1,
      };
    });
  } catch {
    return DEFAULT_CAMPUSES;
  }
}

export default async function HomePage() {
  const campuses = await getActiveCampuses();

  return (
    <>
      <HeroSection />
      <VisionMissionSection />
      <PillarsSection />
      <ProgramsSection />
      <CampusNetworkSection campuses={campuses} />
      <TechFactSection />
      <CodeOfConductSection />
      <StoreEcosystemSection />
      <JoinSection />
      <BrandAssetsSection />
    </>
  );
}
