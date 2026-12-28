import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { MarkdownPreview } from "@/components/admin/MarkdownPreview";

export const dynamic = "force-dynamic";

const CATEGORY_LABEL: Record<string, string> = {
  ANNOUNCEMENT: "Announcement",
  TECH_FACT: "Tech Fact",
  WORKSHOP: "Workshop",
  COMPETITION: "Competition",
  EVENT: "Event",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
      select: { title: true, excerpt: true, coverImage: true },
    });
    if (!post) return { title: "Post Not Found" };
    return {
      title: post.title,
      description: post.excerpt ?? undefined,
      alternates: { canonical: `/posts/${slug}` },
      openGraph: {
        title: post.title,
        description: post.excerpt ?? undefined,
        images: post.coverImage ? [post.coverImage] : undefined,
      },
    };
  } catch {
    return { title: "Post" };
  }
}

export default async function SinglePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.post.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { author: { select: { name: true } } },
  });

  if (!post) {
    notFound();
  }

  return (
    <article className="botify-section field-cool">
      <div className="wrap max-w-[820px]">
        <Link
          href="/posts"
          className="font-display mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[var(--cobalt)] uppercase no-underline hover:underline"
        >
          ← Back to Posts
        </Link>

        <div className="plate guard p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="chamfer-sm font-display bg-[var(--navy)] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-white uppercase">
              {CATEGORY_LABEL[post.category] ?? post.category}
            </span>
            <span className="text-xs font-semibold text-[var(--muted-ink)]">
              {post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                : ""}
              {post.author?.name ? ` · By ${post.author.name}` : ""}
            </span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(26px,4vw,38px)] leading-tight font-extrabold text-[var(--navy)]">
            {post.title}
          </h1>

          {post.titleBn && (
            <p className="bn mt-2 text-xl font-bold text-[var(--cobalt)]">
              {post.titleBn}
            </p>
          )}

          <div className="seg-bar" aria-hidden="true">
            <i className="s1" />
            <i className="s2" />
            <i className="s3" />
            <i className="s4" />
          </div>

          {post.coverImage && (
            <div className="chamfer-sm mt-6 overflow-hidden bg-[var(--navy)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-7 border-t border-[var(--seam-cool)] pt-6">
            <MarkdownPreview content={post.content} />
          </div>
        </div>
      </div>
    </article>
  );
}
