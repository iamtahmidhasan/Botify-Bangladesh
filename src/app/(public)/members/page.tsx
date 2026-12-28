import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import {
  DEFAULT_CAMPUSES,
  type PublicCampusItem,
} from "@/lib/default-campuses";
import { CampusNetworkSection } from "@/components/home/CampusNetworkSection";
import {
  MembersDirectory,
  type PublicCampusFilterOption,
  type PublicMemberCard,
} from "@/components/home/MembersDirectory";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Campus Network & Members Directory",
  description:
    "Explore Botify Bangladesh's nationwide polytechnic campus network, campus coordinators, and registered members directory.",
  alternates: {
    canonical: "/members",
  },
};

export const dynamic = "force-dynamic";

async function getMembersPageData(): Promise<{
  publicCampuses: PublicCampusItem[];
  members: PublicMemberCard[];
  campusOptions: PublicCampusFilterOption[];
}> {
  try {
    const [campusRows, memberRows] = await Promise.all([
      prisma.campus.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
        include: {
          representatives: {
            where: { isActive: true },
            orderBy: { createdAt: "asc" },
          },
        },
      }),
      prisma.member.findMany({
        where: { status: { not: "ARCHIVED" } },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          memberCode: true,
          fullName: true,
          department: true,
          semester: true,
          rawInstitute: true,
          campusId: true,
          status: true,
          campus: {
            select: {
              code: true,
              nameEn: true,
            },
          },
        },
      }),
    ]);

    const publicCampuses: PublicCampusItem[] =
      campusRows.length === 0
        ? DEFAULT_CAMPUSES
        : campusRows.map((row, idx) => {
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

    return {
      publicCampuses,
      members: memberRows.map((m) => ({
        id: m.id,
        memberCode: m.memberCode,
        fullName: m.fullName,
        department: m.department,
        semester: m.semester,
        campusId: m.campusId,
        campusCode: m.campus?.code ?? null,
        campusName: m.campus?.nameEn ?? m.rawInstitute ?? "Other Polytechnic",
        status: m.status,
      })),
      campusOptions: campusRows.map((c) => ({
        id: c.id,
        code: c.code,
        nameEn: c.nameEn,
      })),
    };
  } catch {
    return {
      publicCampuses: DEFAULT_CAMPUSES,
      members: [],
      campusOptions: [],
    };
  }
}

export default async function MembersPage() {
  const { publicCampuses, members, campusOptions } = await getMembersPageData();

  return (
    <>
      <CampusNetworkSection campuses={publicCampuses} />

      <section className="botify-section">
        <div className="wrap">
          <div className="relative mb-[38px]">
            <Reveal y={16}>
              <p className="font-display mb-[14px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
                <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                  Directory
                </span>
                Registered Members • <span className="bn">নিবন্ধিত সদস্য তালিকা</span>
              </p>
              <h2 className="sec-heading">
                বটিফাই বাংলাদেশ<span className="block text-[var(--cobalt)]">সদস্য ডিরেক্টরি</span>
              </h2>
            </Reveal>
            <SegBarAnimate />
            <Reveal y={14} delay={0.1}>
              <p className="bn mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
                সারাদেশের পলিটেকনিক ক্যাম্পাসগুলোর নিবন্ধিত বটিফাই বাংলাদেশ সদস্যদের তালিকা — নাম,
                মেম্বার আইডি বা ক্যাম্পাস অনুযায়ী খুঁজুন।
              </p>
            </Reveal>
          </div>

          <MembersDirectory members={members} campuses={campusOptions} />
        </div>
      </section>
    </>
  );
}
