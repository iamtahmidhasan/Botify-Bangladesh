"use client";

import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

const CONDUCT_RULES = [
  {
    num: "1",
    title: "100% Non-Political & Tech-Only",
    bnDesc:
      "সম্পূর্ণ অরাজনৈতিক এবং প্রযুক্তিকেন্দ্রিক প্ল্যাটফর্ম; কোনো রাজনৈতিক প্রচারণা বা বিতর্ক সম্পূর্ণ নিষিদ্ধ।",
    isRed: false,
  },
  {
    num: "2",
    title: "Free & Consent-Based Membership",
    bnDesc:
      "সাধারণ সদস্যপদ সম্পূর্ণ বিনামূল্যে এবং স্বেচ্ছায় সম্মতি-ভিত্তিক; অনুমতি ছাড়া কাউকে গ্রুপে যুক্ত করা নিষিদ্ধ।",
    isRed: false,
  },
  {
    num: "3",
    title: "Financial Transparency (Zero Tolerance)",
    bnDesc:
      "Botify Headquarter-এর লিখিত ঘোষণা ছাড়া কোনো চাঁদা, ইভেন্ট ফি বা নগদ অর্থ সংগ্রহ সম্পূর্ণ নিষিদ্ধ।",
    isRed: true,
  },
  {
    num: "4",
    title: "Brand & Logo Protection",
    bnDesc:
      "লিখিত অনুমোদন ছাড়া বটিফাই বাংলাদেশের নাম বা লোগো ব্যবহার করে কোনো পোস্টার, পেজ বা ব্যানার তৈরি করা যাবে না।",
    isRed: false,
  },
  {
    num: "5",
    title: "Open to All Departments",
    bnDesc:
      "পলিটেকনিকের যেকোনো ডিপার্টমেন্ট (CST, ET, ENT, MT, Mechatronics, Power, Civil, EMT) ও সেমিস্টারের শিক্ষার্থীরা যুক্ত হতে পারবেন।",
    isRed: false,
  },
];

export function CodeOfConductSection() {
  return (
    <section id="conduct" className="botify-section field-warm">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                06
              </span>
              Code of Conduct • <span className="bn">নীতিমালা</span>
            </p>
            <h2 className="sec-heading">
              অবশ্যপালনীয়<span className="block text-[var(--cobalt)]">৫টি নীতিমালা</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
        </div>

        <Reveal y={20}>
          <div className="plate guard px-7 py-3 min-[760px]:px-10 min-[760px]:py-4">
            <div className="font-display flex items-center gap-3.5 pt-4 pb-1.5 text-[11.5px] font-bold tracking-[0.15em] text-[var(--navy)] uppercase">
              <span>
                Safety Protocol • <span className="bn">নীতিমালা</span>
              </span>
            </div>

            <StaggerContainer
              stagger={0.08}
              className="grid min-[900px]:grid-cols-2 min-[900px]:gap-x-[52px]"
            >
              {CONDUCT_RULES.map((rule) => (
                <StaggerItem
                  key={rule.num}
                  y={14}
                  className="grid grid-cols-[50px_minmax(0,1fr)] gap-[17px] border-t border-[var(--seam-cool)] py-[26px]"
                >
                  <span className={cn("conduct-dial", rule.isRed && "is-red")}>{rule.num}</span>
                  <div>
                    <h3 className="font-display mt-[5px] text-[18.5px] leading-[1.35] font-bold text-[var(--navy)]">
                      {rule.title}
                    </h3>
                    <p className="bn mt-2 text-[15.5px] text-[var(--muted-ink)]">{rule.bnDesc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
