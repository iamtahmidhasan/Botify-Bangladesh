import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { PostEditor } from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id },
  });

  if (!post) {
    notFound();
  }

  return (
    <PostEditor
      mode="edit"
      initialData={{
        id: post.id,
        title: post.title,
        titleBn: post.titleBn ?? "",
        slug: post.slug,
        excerpt: post.excerpt ?? "",
        content: post.content,
        coverImage: post.coverImage ?? "",
        category: post.category,
        status: post.status,
        isPinned: post.isPinned,
      }}
    />
  );
}
