import prisma from "@/lib/prisma";
import { PostsTable } from "@/components/admin/PostsTable";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    include: {
      author: { select: { name: true } },
    },
  });

  const serialized = posts.map((p) => ({
    id: p.id,
    title: p.title,
    titleBn: p.titleBn,
    slug: p.slug,
    category: p.category,
    status: p.status,
    isPinned: p.isPinned,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
    createdAt: p.createdAt.toISOString(),
    author: { name: p.author.name },
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900">Posts</h1>
        <p className="text-sm text-zinc-500">
          Create and manage announcements, tech facts, workshops, and events.
        </p>
      </div>

      <PostsTable initialPosts={serialized} />
    </div>
  );
}
