"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EASE_PRECISION,
  SPRING_TACTILE,
} from "@/components/motion/MotionPrimitives";
import type { PublicPostItem } from "@/components/home/PostsSection";
import { cn } from "cn";

const CATEGORY_LABEL: Record<string, string> = {
  ANNOUNCEMENT: "Announcement",
  TECH_FACT: "Tech Fact",
  WORKSHOP: "Workshop",
  COMPETITION: "Competition",
  EVENT: "Event",
};

export function PostsDirectory({ posts }: { posts: PublicPostItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category !== "ALL" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        (p.titleBn ?? "").toLowerCase().includes(q) ||
        (p.excerpt ?? "").toLowerCase().includes(q)
      );
    });
  }, [posts, query, category]);

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3.5">
        <div className="relative max-w-[440px] flex-[1_1_260px]">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 z-10 size-[18px] -translate-y-1/2 text-[var(--cobalt)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts by title or topic…"
            aria-label="Search posts"
            className="chamfer-sm h-auto min-h-[52px] w-full rounded-none border-[var(--seam-cool)] bg-[var(--panel)] py-3 pr-4 pl-[46px] text-base text-[var(--navy)] placeholder:text-[var(--muted-ink)] focus-visible:outline-3 focus-visible:outline-[var(--sky-deep)]"
          />
        </div>

        <Select
          value={category}
          onValueChange={(v) => {
            if (v) setCategory(v);
          }}
        >
          <SelectTrigger
            aria-label="Filter by category"
            className="chamfer-sm h-[52px] min-w-[180px] rounded-none border-[var(--seam-cool)] bg-[var(--panel)] px-4 text-sm font-semibold text-[var(--navy)]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Categories</SelectItem>
            <SelectItem value="ANNOUNCEMENT">Announcement</SelectItem>
            <SelectItem value="TECH_FACT">Tech Fact</SelectItem>
            <SelectItem value="WORKSHOP">Workshop</SelectItem>
            <SelectItem value="COMPETITION">Competition</SelectItem>
            <SelectItem value="EVENT">Event</SelectItem>
          </SelectContent>
        </Select>

        <p
          className="chamfer-sm inline-flex min-h-[52px] items-center bg-[var(--navy)] px-[18px] py-3 text-[14px] font-semibold text-[#E2E8F0]"
          aria-live="polite"
        >
          <span>
            Showing <b className="text-[var(--sky)]">{filtered.length}</b> of{" "}
            {posts.length} posts
          </span>
        </p>
      </div>

      {/* Posts Grid */}
      <motion.div
        layout
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((post, idx) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              whileHover={{ y: -4 }}
              transition={{
                layout: { duration: 0.28, ease: EASE_PRECISION },
                opacity: { duration: 0.22 },
                y: SPRING_TACTILE,
              }}
              className={cn(
                "plate flex flex-col justify-between px-6 pt-5 pb-6",
                idx % 2 === 1 && "cool"
              )}
            >
              <div>
                {post.coverImage && (
                  <Link
                    href={`/posts/${post.slug}`}
                    className="chamfer-sm mb-4 block overflow-hidden bg-[var(--navy)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </Link>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="chamfer-sm font-display bg-[var(--navy)] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-white uppercase">
                    {CATEGORY_LABEL[post.category] ?? post.category}
                  </span>
                  {post.isPinned && (
                    <span className="font-display text-[10.5px] font-bold tracking-[0.12em] text-[var(--cobalt)] uppercase">
                      Pinned
                    </span>
                  )}
                </div>

                <h2 className="font-display mt-4 text-[19px] leading-snug font-bold text-[var(--navy)]">
                  <Link
                    href={`/posts/${post.slug}`}
                    className="no-underline transition-colors hover:text-[var(--cobalt)]"
                  >
                    {post.title}
                  </Link>
                </h2>

                {post.titleBn && (
                  <p className="bn mt-1.5 text-[15px] font-semibold text-[var(--cobalt)]">
                    {post.titleBn}
                  </p>
                )}

                {post.excerpt && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--muted-ink)]">
                    {post.excerpt}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--seam-cool)] pt-3.5 text-xs font-semibold text-[var(--muted-ink)]">
                <span>
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Published"}
                </span>
                <Link
                  href={`/posts/${post.slug}`}
                  className="font-bold text-[var(--cobalt)] no-underline hover:underline"
                >
                  Read more →
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="chamfer border border-dashed border-[var(--guard)] bg-[var(--panel)] px-6 py-10 text-center text-[var(--muted-ink)]">
          <p className="bn text-lg font-bold text-[var(--navy)]">
            কোনো পোস্ট পাওয়া যায়নি।
          </p>
          <p className="mt-1.5 text-sm">
            No posts match your search or selected category.
          </p>
        </div>
      )}
    </div>
  );
}
