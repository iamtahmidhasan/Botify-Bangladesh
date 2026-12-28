import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { BrandAssetsSection } from "@/components/home/BrandAssetsSection";
import { CodeOfConductSection } from "@/components/home/CodeOfConductSection";
import { HeroSection } from "@/components/home/HeroSection";
import { JoinSection } from "@/components/home/JoinSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { PostsSection, type PublicPostItem } from "@/components/home/PostsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
// import { StoreEcosystemSection } from "@/components/home/StoreEcosystemSection";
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

export const dynamic = "force-dynamic";

async function getLatestPosts(): Promise<PublicPostItem[]> {
  try {
    const rows = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      take: 4,
      orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        titleBn: true,
        slug: true,
        excerpt: true,
        coverImage: true,
        category: true,
        isPinned: true,
        publishedAt: true,
      },
    });

    return rows.map((p) => ({
      ...p,
      publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
    }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const posts = await getLatestPosts();

  return (
    <>
      <HeroSection />
      <VisionMissionSection />
      <PillarsSection />
      <ProgramsSection />
      <PostsSection posts={posts} />
      <TechFactSection />
      <CodeOfConductSection />
      {/* <StoreEcosystemSection /> */}
      <JoinSection />
      <BrandAssetsSection />
    </>
  );
}
