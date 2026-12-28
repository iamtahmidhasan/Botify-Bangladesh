import * as motion from "motion/react-client";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";
import { cn } from "cn";

const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfFKi2c4OO0fWoiE0U9MyNN45uCwfNSC16cKgr11rBYXQZuTw/viewform";
const GUIDE_URL =
  "https://docs.google.com/document/d/1jtxAm8HtdDNwGT6hBXCS6FHRunbZqpuLUv6dLil0-Gs/edit";

export function JoinSection() {
  return (
    <section id="join" className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                08
              </span>
              Join • <span className="bn">যোগ দাও</span>
            </p>
            <h2 className="sec-heading">
              কমিউনিটিতে<span className="block text-[var(--cobalt)]">স্বাগতম</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
          <Reveal y={14} delay={0.1}>
            <p className="bn mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
              সাধারণ সদস্যপদ সম্পূর্ণ বিনামূল্যে এবং স্বেচ্ছায় সম্মতি-ভিত্তিক। পলিটেকনিকের যেকোনো
              ডিপার্টমেন্ট ও সেমিস্টারের শিক্ষার্থীরা যুক্ত হতে পারবেন।
            </p>
          </Reveal>
        </div>

        <div className="grid gap-[18px] min-[960px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[960px]:items-start min-[960px]:gap-[22px]">
          <Reveal y={20} className="min-w-0">
            <div className="activation-panel min-w-0 sm:px-8 sm:py-9">
              <div className="font-display mb-[22px] flex items-center gap-3.5 text-[11.5px] font-bold tracking-[0.15em] text-[var(--sky)] uppercase">
                <span>Member Registration</span>
              </div>
              <h3 className="bn text-2xl leading-[1.4] font-bold text-[#F8FAFC] sm:text-[28px]">
                অফিশিয়াল মেম্বার রেজিস্ট্রেশন
              </h3>
              <p className="mt-[13px] max-w-[560px] text-[15px] text-[#CBD5E1] sm:text-base">
                Join through the official Botify Bangladesh member registration form, then read the
                member guide to understand how the campus network works.
              </p>
              <div className="mt-7 grid gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "sky", size: "lg" }),
                    "h-auto min-h-[54px] w-full px-4 py-3 text-center text-[15px] leading-snug whitespace-normal sm:min-h-[58px] sm:px-6 sm:text-base"
                  )}
                  href={JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Botify Bangladesh — Registration Form
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "outline-light", size: "lg" }),
                    "h-auto min-h-[54px] w-full flex-wrap px-4 py-3 text-center text-[15px] leading-snug whitespace-normal sm:min-h-[58px] sm:px-6 sm:text-base"
                  )}
                  href={GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="bn">অফিশিয়াল মেম্বার গাইড</span> · Member Guide
                </motion.a>
              </div>
              <p className="bn mt-[18px] text-center text-sm text-[#CBD5E1]">
                সদস্যপদ সম্পূর্ণ ফ্রি · ১০০% অরাজনৈতিক · সব ডিপার্টমেন্টের জন্য উন্মুক্ত
              </p>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.12} className="min-w-0">
            <aside className="plate min-w-0 p-3.5">
              <div className="chamfer-sm overflow-hidden bg-[var(--navy)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/asset-3.jpg"
                  alt="Botify Bangladesh Community"
                  className="aspect-[16/10] w-full object-cover object-[center_38%] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="px-2 pt-5 pb-3 sm:px-3.5 sm:pt-6">
                <h3 className="font-display text-[21px] font-bold text-[var(--navy)]">
                  Direct Contact
                </h3>
                <p className="mt-[9px] text-[15px] text-[var(--muted-ink)]">
                  Questions about campus chapters, workshops, or brand usage? Reach Botify
                  Headquarters directly.
                </p>
                <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                  <li className="min-w-0">
                    <motion.a
                      whileHover={{ x: 3 }}
                      transition={SPRING_TACTILE}
                      href="mailto:botifybd@gmail.com"
                      className="chamfer-sm flex min-h-[56px] w-full items-center gap-3 border border-[var(--seam-cool)] bg-[var(--panel-2)] px-3.5 py-[11px] text-[14.5px] font-semibold text-[var(--navy)] no-underline transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] sm:gap-[13px] sm:px-[15px] sm:text-[15px]"
                    >
                      <span className="chamfer-sm flex size-9 flex-none items-center justify-center bg-[var(--navy)] text-[var(--sky)]">
                        <svg
                          aria-hidden="true"
                          className="size-[17px]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </svg>
                      </span>
                      <span className="min-w-0 flex-1 break-all">
                        <small className="font-display block text-[10.5px] font-semibold tracking-[0.12em] text-[var(--muted-ink)] uppercase">
                          Email
                        </small>
                        botifybd@gmail.com
                      </span>
                      <span className="ml-auto flex-none text-[var(--cobalt)]" aria-hidden="true">
                        →
                      </span>
                    </motion.a>
                  </li>
                  <li className="min-w-0">
                    <motion.a
                      whileHover={{ x: 3 }}
                      transition={SPRING_TACTILE}
                      href="https://www.facebook.com/botifybd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chamfer-sm flex min-h-[56px] w-full items-center gap-3 border border-[var(--seam-cool)] bg-[var(--panel-2)] px-3.5 py-[11px] text-[14.5px] font-semibold text-[var(--navy)] no-underline transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] sm:gap-[13px] sm:px-[15px] sm:text-[15px]"
                    >
                      <span className="chamfer-sm flex size-9 flex-none items-center justify-center bg-[var(--navy)] text-[var(--sky)]">
                        <svg
                          aria-hidden="true"
                          className="size-[17px]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      </span>
                      <span className="min-w-0 flex-1 break-all">
                        <small className="font-display block text-[10.5px] font-semibold tracking-[0.12em] text-[var(--muted-ink)] uppercase">
                          Facebook
                        </small>
                        facebook.com/botifybd
                      </span>
                      <span className="ml-auto flex-none text-[var(--cobalt)]" aria-hidden="true">
                        →
                      </span>
                    </motion.a>
                  </li>
                  <li className="min-w-0">
                    <motion.a
                      whileHover={{ x: 3 }}
                      transition={SPRING_TACTILE}
                      href="https://www.instagram.com/botifybd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chamfer-sm flex min-h-[56px] w-full items-center gap-3 border border-[var(--seam-cool)] bg-[var(--panel-2)] px-3.5 py-[11px] text-[14.5px] font-semibold text-[var(--navy)] no-underline transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] sm:gap-[13px] sm:px-[15px] sm:text-[15px]"
                    >
                      <span className="chamfer-sm flex size-9 flex-none items-center justify-center bg-[var(--navy)] text-[var(--sky)]">
                        <svg
                          aria-hidden="true"
                          className="size-[17px]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                        </svg>
                      </span>
                      <span className="min-w-0 flex-1 break-all">
                        <small className="font-display block text-[10.5px] font-semibold tracking-[0.12em] text-[var(--muted-ink)] uppercase">
                          Instagram
                        </small>
                        instagram.com/botifybd
                      </span>
                      <span className="ml-auto flex-none text-[var(--cobalt)]" aria-hidden="true">
                        →
                      </span>
                    </motion.a>
                  </li>
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
