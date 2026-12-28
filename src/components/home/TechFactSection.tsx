import * as motion from "motion/react-client";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, SegBarAnimate } from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";
import { cn } from "cn";

export function TechFactSection() {
  return (
    <section id="tech-fact" className="botify-section">
      <div className="wrap">
        <div className="grid items-center gap-[34px] min-[960px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[960px]:gap-[54px]">
          <Reveal y={20}>
            <motion.figure
              whileHover={{ y: -4 }}
              transition={SPRING_TACTILE}
              className="plate guard p-3.5"
            >
              <div className="font-display flex items-center gap-3.5 px-2 pt-0.5 pb-[13px] text-[11.5px] font-bold tracking-[0.15em] text-[var(--navy)] uppercase">
                <span>Tech Fact</span>
              </div>
              <div className="chamfer-sm overflow-hidden bg-[var(--navy)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/asset-5.jpg"
                  alt="Botify Bangladesh Tech Fact — 20W Neuromorphic AI Brain"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 pt-[15px] pb-1 text-[13.5px] text-[var(--muted-ink)]">
                <b className="text-[var(--navy)]">Neuromorphic AI • 20W Brain</b>
                <a
                  href="https://www.facebook.com/botifybd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--cobalt)] no-underline hover:underline"
                >
                  facebook.com/botifybd →
                </a>
              </figcaption>
            </motion.figure>
          </Reveal>

          <div>
            <Reveal y={16}>
              <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
                <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                  05
                </span>
                Tech Fact • Neuromorphic AI
              </p>
              <h2 className="sec-heading">
                ২০ ওয়াটের মস্তিষ্ক
                <span className="block text-[var(--cobalt)]">রোবটিক্সের নতুন অনুপ্রেরণা</span>
              </h2>
            </Reveal>
            <SegBarAnimate />
            <Reveal y={16} delay={0.1}>
              <p className="bn mt-[22px] max-w-[600px] text-[17.5px] text-[var(--muted-ink)]">
                মানব মস্তিষ্ক মাত্র প্রায় ২০ ওয়াট শক্তিতে জটিল সিদ্ধান্ত নিতে পারে, যেখানে সাধারণ
                এআই সার্ভারে লাগে মেগাওয়াট বিদ্যুৎ। এই দক্ষতা থেকেই রোবটিক্সে তৈরি হচ্ছে
                নিউরোমরফিক চিপ।
              </p>
            </Reveal>
            <Reveal y={16} delay={0.16}>
              <div className="mt-7 flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "navy" }),
                    "flex-[1_1_190px] min-[640px]:min-w-[200px] min-[640px]:flex-none"
                  )}
                  href="https://www.facebook.com/botifybd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Facebook
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "plate" }),
                    "flex-[1_1_190px] min-[640px]:min-w-[200px] min-[640px]:flex-none"
                  )}
                  href="https://www.instagram.com/botifybd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </motion.a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
