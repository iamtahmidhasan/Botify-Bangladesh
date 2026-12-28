import Link from "next/link";
import * as motion from "motion/react-client";
import { buttonVariants } from "@/components/ui/button";
import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";
import { cn } from "cn";

export interface PublicPostItem {
  id: string;
  title: string;
  titleBn: string | null;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string;
  isPinned: boolean;
  publishedAt: string | null;
}

const CATEGORY_LABEL: Record<string, string> = {
  ANNOUNCEMENT: "Announcement",
  TECH_FACT: "Tech Fact",
  WORKSHOP: "Workshop",
  COMPETITION: "Competition",
  EVENT: "Event",
};

export function PostsSection({ posts }: { posts: PublicPostItem[] }) {
  if (posts.length === 0) {
    return null;
  }

  const [featured, ...others] = posts;

  return (
    <section id="posts" className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[38px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal y={16}>
              <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
                <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                  Updates
                </span>
                Community Posts • <span className="bn">সাম্প্রতিক পোস্ট</span>
              </p>
              <h2 className="sec-heading">
                কমিউনিটি<span className="block text-[var(--cobalt)]">পোস্ট ও আপডেট</span>
              </h2>
            </Reveal>
            <SegBarAnimate />
          </div>

          <Link
            href="/posts"
            className={buttonVariants({ variant: "plate", size: "sm" })}
          >
            View All Posts →
          </Link>
        </div>

        {/* Featured / Latest Wide Post */}
        <Reveal y={18}>
          <motion.article
            whileHover={{ y: -3 }}
            transition={SPRING_TACTILE}
            className={cn(
              "plate guard grid items-center gap-6 p-5 sm:p-7",
              featured.coverImage
                ? "min-[880px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]"
                : ""
            )}
          >
            {featured.coverImage && (
              <Link
                href={`/posts/${featured.slug}`}
                className="chamfer-sm block overflow-hidden bg-[var(--navy)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </Link>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="chamfer-sm font-display bg-[var(--cobalt)] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-white uppercase">
                  {CATEGORY_LABEL[featured.category] ?? featured.category}
                </span>
                <span className="font-display text-[11px] font-bold tracking-[0.12em] text-[var(--navy)] uppercase">
                  {featured.isPinned ? "Featured · Latest" : "Latest Post"}
                </span>
              </div>

              <h3 className="font-display mt-4 text-[clamp(22px,3vw,28px)] leading-snug font-extrabold text-[var(--navy)]">
                <Link
                  href={`/posts/${featured.slug}`}
                  className="no-underline transition-colors hover:text-[var(--cobalt)]"
                >
                  {featured.title}
                </Link>
              </h3>

              {featured.titleBn && (
                <p className="bn mt-1.5 text-base font-semibold text-[var(--cobalt)]">
                  {featured.titleBn}
                </p>
              )}

              {featured.excerpt && (
                <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted-ink)]">
                  {featured.excerpt}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--seam-cool)] pt-4">
                <span className="text-xs font-semibold text-[var(--muted-ink)]">
                  {featured.publishedAt
                    ? new Date(featured.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Published"}
                </span>
                <Link
                  href={`/posts/${featured.slug}`}
                  className="font-display text-xs font-bold tracking-[0.08em] text-[var(--cobalt)] uppercase no-underline hover:underline"
                >
                  Read Full Post →
                </Link>
              </div>
            </div>
          </motion.article>
        </Reveal>

        {/* Compact Uniform Grid for Other Posts */}
        {others.length > 0 && (
          <StaggerContainer className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((post, idx) => (
              <StaggerItem key={post.id}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    "plate flex h-full flex-col justify-between p-5",
                    idx % 2 === 0 && "cool"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="chamfer-sm font-display bg-[var(--navy)] px-2 py-0.5 text-[10px] font-extrabold tracking-[0.1em] text-white uppercase">
                        {CATEGORY_LABEL[post.category] ?? post.category}
                      </span>
                      <span className="text-[11px] font-medium text-[var(--muted-ink)]">
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })
                          : ""}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 line-clamp-2 text-[16.5px] leading-snug font-bold text-[var(--navy)]">
                      <Link
                        href={`/posts/${post.slug}`}
                        className="no-underline transition-colors hover:text-[var(--cobalt)]"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    {post.excerpt && (
                      <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--muted-ink)]">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[var(--seam-cool)] pt-3 text-right">
                    <Link
                      href={`/posts/${post.slug}`}
                      className="text-xs font-bold text-[var(--cobalt)] no-underline hover:underline"
                    >
                      Read →
                    </Link>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
