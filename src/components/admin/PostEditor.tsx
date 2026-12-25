"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Bold,
  Code,
  Heading2,
  Italic,
  Link2,
  List,
  Quote,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MarkdownPreview } from "@/components/admin/MarkdownPreview";
import {
  createPostAction,
  updatePostAction,
} from "@/app/(admin)/admin/posts/actions";
import type { PostCategory, PostStatus } from "../../../generated/prisma/enums";
import { cn } from "cn";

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
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [mobileTab, setMobileTab] = useState<"write" | "preview">("write");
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

  const insertMarkdown = (before: string, after = "", placeholder = "text") => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = form.content.slice(start, end) || placeholder;
    const next =
      form.content.slice(0, start) +
      before +
      selected +
      after +
      form.content.slice(end);

    setForm((prev) => ({ ...prev, content: next }));

    requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + before.length;
      const cursorEnd = cursorStart + selected.length;
      el.setSelectionRange(cursorStart, cursorEnd);
    });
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
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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
              Markdown-enabled editor with live side-by-side preview.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : mode === "create" ? "Create Post" : "Save Changes"}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          {error}
        </div>
      )}

      {/* Compact Post Metadata Card */}
      <div className="grid gap-4 rounded-xl border border-zinc-200/80 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="title" className="block text-xs font-medium text-zinc-600">
            Title <span className="text-red-500">*</span>
          </label>
          <Input
            id="title"
            type="text"
            required
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. National Robotics Workshop 2026"
            className="mt-1.5 h-9 bg-white"
          />
        </div>

        <div>
          <label htmlFor="titleBn" className="block text-xs font-medium text-zinc-600">
            Bangla Title (Optional)
          </label>
          <Input
            id="titleBn"
            type="text"
            value={form.titleBn}
            onChange={(e) => setForm((p) => ({ ...p, titleBn: e.target.value }))}
            placeholder="যেমন: জাতীয় রোবটিক্স ওয়ার্কশপ ২০২৬"
            className="bn mt-1.5 h-9 bg-white"
          />
        </div>

        <div>
          <label htmlFor="slug" className="block text-xs font-medium text-zinc-600">
            Slug
          </label>
          <Input
            id="slug"
            type="text"
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              setForm((p) => ({ ...p, slug: e.target.value }));
            }}
            placeholder="national-robotics-workshop-2026"
            className="mt-1.5 h-9 bg-zinc-50/70 font-mono text-xs text-zinc-600 focus-visible:bg-white"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-xs font-medium text-zinc-600">
            Category
          </label>
          <Select
            value={form.category}
            onValueChange={(v) => {
              if (v) setForm((p) => ({ ...p, category: v as PostCategory }));
            }}
          >
            <SelectTrigger id="category" className="mt-1.5 h-9 w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="status" className="block text-xs font-medium text-zinc-600">
            Status
          </label>
          <Select
            value={form.status}
            onValueChange={(v) => {
              if (v) setForm((p) => ({ ...p, status: v as PostStatus }));
            }}
          >
            <SelectTrigger id="status" className="mt-1.5 h-9 w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="coverImage" className="block text-xs font-medium text-zinc-600">
            Cover Image URL
          </label>
          <Input
            id="coverImage"
            type="url"
            value={form.coverImage}
            onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
            placeholder="https://..."
            className="mt-1.5 h-9 bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="excerpt" className="block text-xs font-medium text-zinc-600">
            Short Excerpt
          </label>
          <Input
            id="excerpt"
            type="text"
            value={form.excerpt}
            onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
            placeholder="Brief 1-2 sentence summary shown on cards..."
            className="mt-1.5 h-9 bg-white"
          />
        </div>

        <div className="flex items-end pb-2">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={form.isPinned}
              onChange={(e) => setForm((p) => ({ ...p, isPinned: e.target.checked }))}
              className="size-3.5 rounded border-zinc-300 accent-zinc-900"
            />
            <span className="text-xs font-medium text-zinc-600">Pin post to top</span>
          </label>
        </div>
      </div>

      {/* Mobile Write / Preview Switcher */}
      <div className="flex items-center gap-1 border-b border-zinc-100 pb-1 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab("write")}
          className={cn(
            "px-3 py-1.5 text-[13px] transition-colors",
            mobileTab === "write"
              ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
              : "rounded-lg border-b-2 border-transparent text-zinc-500"
          )}
        >
          Markdown
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={cn(
            "px-3 py-1.5 text-[13px] transition-colors",
            mobileTab === "preview"
              ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
              : "rounded-lg border-b-2 border-transparent text-zinc-500"
          )}
        >
          Preview
        </button>
      </div>

      {/* Side-by-Side Markdown Editor + Live Preview */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Left: Markdown Write Pane */}
        <div
          className={cn(
            "flex flex-col overflow-hidden rounded-xl border border-zinc-200/80 bg-white",
            mobileTab !== "write" && "hidden lg:flex"
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/50 px-3.5 py-2">
            <span className="text-[11px] font-medium tracking-wide text-zinc-500 uppercase">
              Markdown
            </span>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => insertMarkdown("## ", "", "Heading")}
                title="Heading"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Heading2 className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("**", "**", "bold")}
                title="Bold"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Bold className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("_", "_", "italic")}
                title="Italic"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Italic className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("- ", "", "List item")}
                title="List"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <List className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("> ", "", "Quote")}
                title="Blockquote"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Quote className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("[", "](https://)", "link text")}
                title="Link"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Link2 className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertMarkdown("`", "`", "code")}
                title="Inline Code"
                className="cursor-pointer rounded-md p-1.5 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900"
              >
                <Code className="size-3.5" />
              </button>
            </div>
          </div>

          <textarea
            ref={textareaRef}
            id="content"
            required
            rows={18}
            value={form.content}
            onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
            placeholder={"# Write your post in Markdown...\n\nUse **bold**, _italic_, lists, links, and code blocks."}
            className="min-h-[420px] w-full flex-1 resize-y bg-white p-4 font-mono text-[13px] leading-relaxed text-zinc-900 outline-none placeholder:text-zinc-400"
          />
        </div>

        {/* Right: Live Preview Pane */}
        <div
          className={cn(
            "flex flex-col overflow-hidden rounded-xl border border-zinc-200/80 bg-white",
            mobileTab !== "preview" && "hidden lg:flex"
          )}
        >
          <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/50 px-4 py-2.5">
            <span className="text-[11px] font-medium tracking-wide text-zinc-500 uppercase">
              Live Preview
            </span>
            <span className="text-[11px] text-zinc-400">GFM Markdown</span>
          </div>

          <div className="min-h-[420px] flex-1 overflow-y-auto p-5">
            {(form.title || form.titleBn || form.coverImage) && (
              <div className="mb-4 border-b border-zinc-100 pb-4">
                {form.coverImage && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={form.coverImage}
                    alt={form.title || "Cover preview"}
                    className="mb-3 max-h-44 w-full rounded-lg object-cover"
                  />
                )}
                {form.title && (
                  <h2 className="text-lg font-bold tracking-tight text-zinc-900">
                    {form.title}
                  </h2>
                )}
                {form.titleBn && (
                  <p className="bn mt-0.5 text-sm font-medium text-zinc-600">
                    {form.titleBn}
                  </p>
                )}
              </div>
            )}

            <MarkdownPreview content={form.content} />
          </div>
        </div>
      </div>
    </form>
  );
}
