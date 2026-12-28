import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { PostsDirectory } from "@/components/home/PostsDirectory";
import type { PublicPostItem } from "@/components/home/PostsSection";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Posts & Updates",
  description:
    "Read announcements, tech facts, robotics workshop guides, and competition updates from Botify Bangladesh.",
  alternates: {
    canonical: "/posts",
  },
};

export const dynamic = "force-dynamic";

async function getPublishedPosts(): Promise<PublicPostItem[]> {
  try {
    const rows = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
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

export default async function PostsPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[38px]">
          <Reveal immediate y={16}>
            <p className="font-display mb-[14px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                Updates
              </span>
              Posts &amp; Tech Facts • <span className="bn">পোস্ট ও আপডেট</span>
            </p>
            <h1 className="sec-heading">
              বটিফাই বাংলাদেশ<span className="block text-[var(--cobalt)]">পোস্ট ও সংবাদ</span>
            </h1>
          </Reveal>
          <SegBarAnimate immediate delay={0.14} />
          <Reveal immediate y={14} delay={0.18}>
            <p className="bn mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
              রোবটিক্স টেক ফ্যাক্ট, ওয়ার্কশপ, প্রতিযোগিতা এবং কমিউনিটির সর্বশেষ ঘোষণা।
            </p>
          </Reveal>
        </div>

        <PostsDirectory posts={posts} />
      </div>
    </section>
  );
}
