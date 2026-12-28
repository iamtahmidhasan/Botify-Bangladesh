import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import {
  MembersDirectory,
  type PublicCampusFilterOption,
  type PublicMemberCard,
} from "@/components/home/MembersDirectory";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Members Directory",
  description:
    "Explore Botify Bangladesh's registered polytechnic robotics community members directory across Bangladesh.",
  alternates: {
    canonical: "/members",
  },
};

export const dynamic = "force-dynamic";

async function getDirectoryData(): Promise<{
  members: PublicMemberCard[];
  campusOptions: PublicCampusFilterOption[];
}> {
  try {
    const [campusRows, memberRows] = await Promise.all([
      prisma.campus.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
        select: {
          id: true,
          code: true,
          nameEn: true,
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

    return {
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
      campusOptions: campusRows,
    };
  } catch {
    return {
      members: [],
      campusOptions: [],
    };
  }
}

export default async function MembersPage() {
  const { members, campusOptions } = await getDirectoryData();

  return (
    <section className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[38px]">
          <Reveal immediate y={16}>
            <p className="font-display mb-[14px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                Directory
              </span>
              Registered Members • <span className="bn">নিবন্ধিত সদস্য তালিকা</span>
            </p>
            <h1 className="sec-heading">
              বটিফাই বাংলাদেশ<span className="block text-[var(--cobalt)]">সদস্য ডিরেক্টরি</span>
            </h1>
          </Reveal>
          <SegBarAnimate immediate delay={0.14} />
          <Reveal immediate y={14} delay={0.18}>
            <p className="bn mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
              সারাদেশের পলিটেকনিক ক্যাম্পাসগুলোর নিবন্ধিত বটিফাই বাংলাদেশ সদস্যদের তালিকা — নাম,
              মেম্বার আইডি বা ক্যাম্পাস অনুযায়ী খুঁজুন।
            </p>
          </Reveal>
        </div>

        <MembersDirectory members={members} campuses={campusOptions} />
      </div>
    </section>
  );
}
