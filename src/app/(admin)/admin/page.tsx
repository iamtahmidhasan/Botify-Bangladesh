import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [totalPosts, publishedPosts, draftPosts, pinnedPosts, recentPosts] =
    await Promise.all([
      prisma.post.count(),
      prisma.post.count({ where: { status: "PUBLISHED" } }),
      prisma.post.count({ where: { status: "DRAFT" } }),
      prisma.post.count({ where: { isPinned: true } }),
      prisma.post.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          category: true,
          status: true,
        },
      }),
    ]);

  const stats = [
    { label: "Total Posts", value: totalPosts },
    { label: "Published", value: publishedPosts },
    { label: "Drafts", value: draftPosts },
    { label: "Pinned", value: pinnedPosts },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
            Overview
          </h1>
          <p className="mt-0.5 text-xs text-zinc-500">
            Manage posts, announcements, and community updates.
          </p>
        </div>

        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Plus className="size-3.5" />
          <span>New Post</span>
        </Link>
      </div>

      {/* Rounded Minimal Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200/80 bg-zinc-50/40 p-4"
          >
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="mt-1.5 text-2xl font-semibold tabular-nums text-zinc-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Posts Card */}
      <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-3.5">
          <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            Recent Posts
          </h2>
          <Link
            href="/admin/posts"
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <span>All posts</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>

        <div className="divide-y divide-zinc-100">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/admin/posts/${post.id}/edit`}
              className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-zinc-50/70"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-900">
                  {post.title}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">{post.category}</p>
              </div>
              <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                {post.status === "PUBLISHED"
                  ? "Published"
                  : post.status === "DRAFT"
                    ? "Draft"
                    : "Archived"}
              </span>
            </Link>
          ))}

          {recentPosts.length === 0 && (
            <p className="px-5 py-10 text-center text-xs text-zinc-400">
              No posts yet. Create your first post to get started.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
