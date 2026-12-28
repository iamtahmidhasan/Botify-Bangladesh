"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Pencil, Pin, Plus, Trash2 } from "lucide-react";
import {
  deletePostAction,
  togglePostStatusAction,
} from "@/app/(admin)/admin/posts/actions";
import type { PostCategory, PostStatus } from "../../../generated/prisma/enums";
import { cn } from "cn";

export interface PostListItem {
  id: string;
  title: string;
  titleBn: string | null;
  slug: string;
  category: PostCategory;
  status: PostStatus;
  isPinned: boolean;
  publishedAt: string | null;
  createdAt: string;
  author: { name: string };
}

const STATUS_DOT: Record<PostStatus, string> = {
  PUBLISHED: "bg-emerald-500",
  DRAFT: "bg-amber-400",
  ARCHIVED: "bg-zinc-300",
};

const STATUS_LABEL: Record<PostStatus, string> = {
  PUBLISHED: "Published",
  DRAFT: "Draft",
  ARCHIVED: "Archived",
};

const CATEGORY_LABEL: Record<PostCategory, string> = {
  ANNOUNCEMENT: "Announcement",
  TECH_FACT: "Tech Fact",
  WORKSHOP: "Workshop",
  COMPETITION: "Competition",
  EVENT: "Event",
};

export function PostsTable({ initialPosts }: { initialPosts: PostListItem[] }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [statusFilter, setStatusFilter] = useState<PostStatus | "ALL">("ALL");
  const [busyId, setBusyId] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      ALL: posts.length,
      PUBLISHED: posts.filter((p) => p.status === "PUBLISHED").length,
      DRAFT: posts.filter((p) => p.status === "DRAFT").length,
      ARCHIVED: posts.filter((p) => p.status === "ARCHIVED").length,
    };
  }, [posts]);

  const STATUS_TABS: { value: PostStatus | "ALL"; label: string }[] = [
    { value: "ALL", label: "All" },
    { value: "PUBLISHED", label: "Published" },
    { value: "DRAFT", label: "Draft" },
    { value: "ARCHIVED", label: "Archived" },
  ];

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
      return true;
    });
  }, [posts, statusFilter]);

  const handleToggleStatus = async (post: PostListItem) => {
    const nextStatus: PostStatus = post.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setBusyId(post.id);
    try {
      const result = await togglePostStatusAction(post.id, nextStatus);
      if (result.ok) {
        setPosts((prev) =>
          prev.map((item) =>
            item.id === post.id ? { ...item, status: nextStatus } : item
          )
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (post: PostListItem) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setBusyId(post.id);
    try {
      const result = await deletePostAction(post.id);
      if (result.ok) {
        setPosts((prev) => prev.filter((item) => item.id !== post.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Status Tabs (single-line scrollable) + New Post */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-2">
        <div
          role="tablist"
          aria-label="Filter posts by status"
          className="flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStatusFilter(tab.value)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
                    : "rounded-lg border-b-2 border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[11px] tabular-nums",
                    isActive ? "text-zinc-700" : "text-zinc-400"
                  )}
                >
                  {counts[tab.value]}
                </span>
              </button>
            );
          })}
        </div>

        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Plus className="size-3.5" />
          <span>New Post</span>
        </Link>
      </div>

      {/* Mobile Cards (< md) */}
      <div className="space-y-3 md:hidden">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="space-y-3 rounded-xl border border-zinc-200/80 bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  {post.isPinned && (
                    <Pin className="size-3 shrink-0 text-zinc-400" aria-label="Pinned" />
                  )}
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="text-sm font-medium text-zinc-900 hover:underline"
                  >
                    {post.title}
                  </Link>
                </div>
                {post.titleBn && (
                  <p className="bn mt-0.5 text-xs text-zinc-400">{post.titleBn}</p>
                )}
              </div>

              <button
                type="button"
                disabled={busyId === post.id}
                onClick={() => handleToggleStatus(post)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600 disabled:opacity-50"
              >
                <span className={cn("size-1.5 rounded-full", STATUS_DOT[post.status])} />
                <span>{STATUS_LABEL[post.status]}</span>
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs text-zinc-500">
              <span>
                {CATEGORY_LABEL[post.category]} · {post.author.name}
              </span>
              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                  aria-label={`Edit ${post.title}`}
                >
                  <Pencil className="size-3.5" />
                </Link>
                <button
                  type="button"
                  disabled={busyId === post.id}
                  onClick={() => handleDelete(post)}
                  className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  aria-label={`Delete ${post.title}`}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-10 text-center text-xs text-zinc-400">
            No posts found.
          </div>
        )}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="hidden overflow-hidden rounded-xl border border-zinc-200/80 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                <th className="py-3 pr-4 pl-5 font-medium">Title</th>
                <th className="px-3 py-3 font-medium">Category</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Author</th>
                <th className="py-3 pr-5 pl-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtered.map((post) => (
                <tr key={post.id} className="group hover:bg-zinc-50/60">
                  <td className="py-3.5 pr-4 pl-5">
                    <div className="flex items-center gap-2">
                      {post.isPinned && (
                        <Pin className="size-3 shrink-0 text-zinc-400" aria-label="Pinned" />
                      )}
                      <div className="min-w-0">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="text-sm font-medium text-zinc-900 hover:underline"
                        >
                          {post.title}
                        </Link>
                        {post.titleBn && (
                          <p className="bn truncate text-xs text-zinc-400">{post.titleBn}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-zinc-500">
                    {CATEGORY_LABEL[post.category]}
                  </td>
                  <td className="px-3 py-3.5">
                    <button
                      type="button"
                      disabled={busyId === post.id}
                      onClick={() => handleToggleStatus(post)}
                      title="Click to toggle Published / Draft"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 disabled:opacity-50"
                    >
                      <span className={cn("size-1.5 rounded-full", STATUS_DOT[post.status])} />
                      <span>{STATUS_LABEL[post.status]}</span>
                    </button>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-zinc-400">{post.author.name}</td>
                  <td className="py-3.5 pr-5 pl-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        aria-label={`Edit ${post.title}`}
                      >
                        <Pencil className="size-3.5" />
                      </Link>
                      <button
                        type="button"
                        disabled={busyId === post.id}
                        onClick={() => handleDelete(post)}
                        className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        aria-label={`Delete ${post.title}`}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-xs text-zinc-400">
                    No posts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
