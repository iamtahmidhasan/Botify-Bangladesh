import * as motion from "motion/react-client";
import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";

export function VisionMissionSection() {
  return (
    <section id="about" className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                01
              </span>
              About • <span className="bn">আমাদের সম্পর্কে</span>
            </p>
            <h2 className="sec-heading">
              আমাদের ভিশন<span className="block text-[var(--cobalt)]">ও মিশন</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
        </div>

        <StaggerContainer className="grid gap-4 min-[860px]:grid-cols-2 min-[860px]:gap-[18px]">
          <StaggerItem>
            <motion.article
              whileHover={{ y: -4 }}
              transition={SPRING_TACTILE}
              className="plate guard h-full px-[30px] pt-[30px] pb-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="chamfer-sm font-display bg-[var(--cobalt)] px-3 py-[7px] text-[11.5px] font-extrabold tracking-[0.14em] text-white">
                  VISION
                </span>
              </div>
              <h3 className="font-display mt-5 text-[26px] font-extrabold text-[var(--navy)]">
                Vision <span className="bn text-[22px] font-bold text-[var(--cobalt)]">· ভিশন</span>
              </h3>
              <p className="mt-[15px] text-[16.5px] text-[var(--ink)]">
                To cultivate a skilled, innovative, and self-reliant generation of Polytechnic
                engineers who go beyond theory to solve real-world technological challenges and
                represent Bangladesh on national and international stages.
              </p>
              <p className="bn mt-5 border-t border-[var(--seam-cool)] bg-[image:repeating-linear-gradient(90deg,rgba(15,23,42,0.2)_0_2px,transparent_2px_44px)] bg-[length:100%_5px] bg-top bg-no-repeat pt-[19px] text-[16.5px] text-[var(--muted-ink)]">
                সারাদেশের প্রতিটি পলিটেকনিক ক্যাম্পাসকে একটি সংগঠিত জাতীয় রোবটিক্স ও উদ্ভাবনী
                নেটওয়ার্কে যুক্ত করা এবং বাস্তব প্রযুক্তিগত সমস্যা সমাধানের মাধ্যমে জাতীয় ও
                আন্তর্জাতিক পর্যায়ে নেতৃত্ব গড়ে তোলা।
              </p>
            </motion.article>
          </StaggerItem>

          <StaggerItem>
            <motion.article
              whileHover={{ y: -4 }}
              transition={SPRING_TACTILE}
              className="plate guard guard-mint h-full px-[30px] pt-[30px] pb-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="chamfer-sm font-display bg-[var(--navy)] px-3 py-[7px] text-[11.5px] font-extrabold tracking-[0.14em] text-white">
                  MISSION
                </span>
              </div>
              <h3 className="font-display mt-5 text-[26px] font-extrabold text-[var(--navy)]">
                Mission <span className="bn text-[22px] font-bold text-[var(--cobalt)]">· মিশন</span>
              </h3>
              <p className="mt-[15px] text-[16.5px] text-[var(--ink)]">
                To build a practical, hands-on robotics, electronics, and project-based learning
                culture across every Polytechnic Institute in Bangladesh through workshops, peer
                mentorship, and collaborative prototyping.
              </p>
              <p className="bn mt-5 border-t border-[var(--seam-cool)] bg-[image:repeating-linear-gradient(90deg,rgba(15,23,42,0.2)_0_2px,transparent_2px_44px)] bg-[length:100%_5px] bg-top bg-no-repeat pt-[19px] text-[16.5px] text-[var(--muted-ink)]">
                হাতে-কলমে প্রযুক্তি শিক্ষা, বাস্তব প্রজেক্ট ও সিনিয়র-জুনিয়র মেন্টরশিপের মাধ্যমে
                পলিটেকনিক শিক্ষার্থীদের জাতীয় ও আন্তর্জাতিক মঞ্চের জন্য প্রস্তুত করা।
              </p>
            </motion.article>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
