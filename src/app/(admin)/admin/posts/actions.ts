"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getAdminUser, hasAdminAccess } from "@/lib/admin-auth";
import type { PostCategory, PostStatus } from "../../../../../generated/prisma/enums";

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `post-${Date.now()}`;
}

async function assertAdmin() {
  const user = await getAdminUser();
  if (!user || !hasAdminAccess(user.role)) {
    throw new Error("Unauthorized");
  }
  return user;
}

export interface SavePostInput {
  title: string;
  titleBn?: string;
  slug?: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  category: PostCategory;
  status: PostStatus;
  isPinned: boolean;
}

export async function createPostAction(
  input: SavePostInput
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  try {
    const user = await assertAdmin();
    const title = input.title.trim();
    const content = input.content.trim();

    if (!title || !content) {
      return { ok: false, error: "Title and content are required." };
    }

    let slug = slugify(input.slug?.trim() || title);
    const existing = await prisma.post.findUnique({ where: { slug } });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const post = await prisma.post.create({
      data: {
        title,
        titleBn: input.titleBn?.trim() || null,
        slug,
        excerpt: input.excerpt?.trim() || null,
        content,
        coverImage: input.coverImage?.trim() || null,
        category: input.category,
        status: input.status,
        isPinned: Boolean(input.isPinned),
        publishedAt: input.status === "PUBLISHED" ? new Date() : null,
        authorId: user.id,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    return { ok: true, id: post.id };
  } catch (err) {
    console.error("createPostAction error:", err);
    return { ok: false, error: "Failed to create post." };
  }
}

export async function updatePostAction(
  id: string,
  input: SavePostInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Post not found." };
    }

    const title = input.title.trim();
    const content = input.content.trim();
    if (!title || !content) {
      return { ok: false, error: "Title and content are required." };
    }

    await prisma.post.update({
      where: { id },
      data: {
        title,
        titleBn: input.titleBn?.trim() || null,
        slug: slugify(input.slug?.trim() || title),
        excerpt: input.excerpt?.trim() || null,
        content,
        coverImage: input.coverImage?.trim() || null,
        category: input.category,
        status: input.status,
        isPinned: Boolean(input.isPinned),
        ...(input.status === "PUBLISHED" && !existing.publishedAt
          ? { publishedAt: new Date() }
          : {}),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    revalidatePath(`/admin/posts/${id}/edit`);
    return { ok: true };
  } catch (err) {
    console.error("updatePostAction error:", err);
    return { ok: false, error: "Failed to update post." };
  }
}

export async function togglePostStatusAction(
  id: string,
  nextStatus: PostStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Post not found." };
    }

    await prisma.post.update({
      where: { id },
      data: {
        status: nextStatus,
        ...(nextStatus === "PUBLISHED" && !existing.publishedAt
          ? { publishedAt: new Date() }
          : {}),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    return { ok: true };
  } catch (err) {
    console.error("togglePostStatusAction error:", err);
    return { ok: false, error: "Failed to update status." };
  }
}

export async function deletePostAction(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    await prisma.post.delete({ where: { id } });
    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    return { ok: true };
  } catch (err) {
    console.error("deletePostAction error:", err);
    return { ok: false, error: "Failed to delete post." };
  }
}
