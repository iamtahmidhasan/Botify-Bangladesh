import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import {
  DEFAULT_CAMPUSES,
  type PublicCampusItem,
} from "@/lib/default-campuses";
import { CampusNetworkSection } from "@/components/home/CampusNetworkSection";

export const metadata: Metadata = {
  title: "Campus Network",
  description:
    "Explore Botify Bangladesh's nationwide polytechnic campus network and acting campus coordinators across Bangladesh.",
  alternates: {
    canonical: "/campuses",
  },
};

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

export default async function CampusesPage() {
  const campuses = await getActiveCampuses();

  return <CampusNetworkSection campuses={campuses} />;
}
