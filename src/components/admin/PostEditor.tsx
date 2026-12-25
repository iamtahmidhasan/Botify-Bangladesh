"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import {
  createPostAction,
  updatePostAction,
} from "@/app/(admin)/admin/posts/actions";
import type { PostCategory, PostStatus } from "../../../generated/prisma/enums";

export interface PostFormData {
  id?: string;
  title: string;
  titleBn: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: PostCategory;
  status: PostStatus;
  isPinned: boolean;
}

const CATEGORIES: { value: PostCategory; label: string }[] = [
  { value: "ANNOUNCEMENT", label: "Announcement" },
  { value: "TECH_FACT", label: "Tech Fact" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "COMPETITION", label: "Competition" },
  { value: "EVENT", label: "Event" },
];

const STATUSES: { value: PostStatus; label: string }[] = [
  { value: "DRAFT", label: "Draft" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ARCHIVED", label: "Archived" },
];

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function PostEditor({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: PostFormData;
}) {
  const router = useRouter();
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<PostFormData>(
    initialData ?? {
      title: "",
      titleBn: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImage: "",
      category: "ANNOUNCEMENT",
      status: "DRAFT",
      isPinned: false,
    }
  );

  const handleTitleChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : toSlug(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const result =
        mode === "create"
          ? await createPostAction(form)
          : await updatePostAction(initialData!.id!, form);

      if (!result.ok) {
        setError(result.error);
        setSaving(false);
        return;
      }

      router.push("/admin/posts");
      router.refresh();
    } catch {
      setError("Failed to save post.");
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/posts"
          className="inline-flex size-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
          aria-label="Back to posts"
        >
          <ArrowLeft className="size-4" />
        </Link>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
            {mode === "create" ? "New Post" : "Edit Post"}
          </h1>
          <p className="text-xs text-zinc-400">
            {mode === "create"
              ? "Write an announcement, tech fact, or workshop update."
              : "Update post details and publishing status."}
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
      >
        {/* Writing Card */}
        <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-white p-5">
          <div>
            <label htmlFor="title" className="block text-xs font-medium text-zinc-600">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. National Robotics Workshop 2026"
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="titleBn" className="block text-xs font-medium text-zinc-600">
              Bangla Title (Optional)
            </label>
            <input
              id="titleBn"
              type="text"
              value={form.titleBn}
              onChange={(e) => setForm((p) => ({ ...p, titleBn: e.target.value }))}
              placeholder="যেমন: জাতীয় রোবটিক্স ওয়ার্কশপ ২০২৬"
              className="bn mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="slug" className="block text-xs font-medium text-zinc-600">
              Slug
            </label>
            <input
              id="slug"
              type="text"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                setForm((p) => ({ ...p, slug: e.target.value }));
              }}
              placeholder="national-robotics-workshop-2026"
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-2 font-mono text-xs text-zinc-600 outline-none focus:border-zinc-400 focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="excerpt" className="block text-xs font-medium text-zinc-600">
              Excerpt
            </label>
            <textarea
              id="excerpt"
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
              placeholder="Brief 1-2 sentence summary..."
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-xs font-medium text-zinc-600">
              Content <span className="text-red-500">*</span>
            </label>
            <textarea
              id="content"
              required
              rows={11}
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              placeholder="Write the full post content..."
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm leading-relaxed text-zinc-900 outline-none focus:border-zinc-400"
            />
          </div>
        </div>

        {/* Metadata Card */}
        <div className="h-fit space-y-4 rounded-xl border border-zinc-200/80 bg-white p-5">
          <div>
            <label htmlFor="status" className="block text-xs font-medium text-zinc-600">
              Status
            </label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                setForm((p) => ({ ...p, status: e.target.value as PostStatus }))
              }
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-medium text-zinc-600">
              Category
            </label>
            <select
              id="category"
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value as PostCategory }))
              }
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="coverImage" className="block text-xs font-medium text-zinc-600">
              Cover Image URL
            </label>
            <input
              id="coverImage"
              type="url"
              value={form.coverImage}
              onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 pt-1">
            <input
              type="checkbox"
              checked={form.isPinned}
              onChange={(e) => setForm((p) => ({ ...p, isPinned: e.target.checked }))}
              className="size-3.5 rounded border-zinc-300 accent-zinc-900"
            />
            <span className="text-xs text-zinc-600">Pin to top</span>
          </label>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : mode === "create" ? "Create Post" : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
