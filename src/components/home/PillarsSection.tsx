import * as motion from "motion/react-client";
import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";
import { cn } from "cn";

const PILLARS = [
  {
    idx: "P-01",
    word: "LEARN",
    wordClass: "",
    cool: false,
    offsetClass: "",
    bnTitle: "হাতে-কলমে শেখা",
    bnDesc:
      "ক্লাসরুমের তত্ত্বের পাশাপাশি রোবটিক্স, ইলেকট্রনিক্স, Arduino/ESP32, সার্কিট ও পিসিবি (PCB) ডিজাইন এবং এমবেডেড প্রোগ্রামিংয়ের বাস্তব অনুশীলন।",
  },
  {
    idx: "P-02",
    word: "BUILD",
    wordClass: "text-[var(--cobalt)]",
    cool: true,
    offsetClass: "min-[860px]:ml-[56px]",
    bnTitle: "বাস্তব প্রজেক্ট নির্মাণ",
    bnDesc:
      "দলগতভাবে রোভার, ড্রোন, রোবটিক আর্ম, অটোনোমাস রোবট এবং বাস্তব সমস্যার সমাধানভিত্তিক প্রোটোটাইপ তৈরি করা।",
  },
  {
    idx: "P-03",
    word: "LEAD",
    wordClass: "outline",
    cool: false,
    offsetClass: "min-[860px]:ml-[112px]",
    bnTitle: "প্রযুক্তি নেতৃত্ব",
    bnDesc:
      "নিজ ক্যাম্পাসে প্রযুক্তি চর্চা ছড়িয়ে দেওয়া, ওয়ার্কশপ সমন্বয় এবং জাতীয় পর্যায়ের রোবটিক্স প্রতিযোগিতায় নেতৃত্ব দেওয়া।",
  },
];

export function PillarsSection() {
  return (
    <section id="pillars" className="botify-section">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                02
              </span>
              Core Pillars • <span className="bn">মৌলিক তিন স্তম্ভ</span>
            </p>
            <h2 className="sec-heading">
              তিনটি স্তম্ভ,<span className="block text-[var(--cobalt)]">একটি পথ</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
        </div>

        <StaggerContainer stagger={0.11} className="grid gap-4">
          {PILLARS.map((pillar) => (
            <StaggerItem key={pillar.idx} x={-16} y={14}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={SPRING_TACTILE}
                className={cn(
                  "plate grid items-center gap-4 px-[30px] pt-[30px] pb-8 min-[860px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[860px]:gap-[46px] min-[860px]:px-[42px] min-[860px]:py-[38px]",
                  pillar.cool && "cool",
                  pillar.offsetClass
                )}
              >
                <p className={cn("pillar-word", pillar.wordClass)}>{pillar.word}</p>
                <div>
                  <div className="mb-3.5 flex items-center gap-3.5">
                    <span className="chamfer-sm font-display bg-[var(--navy)] px-2.5 py-1.5 text-xs font-extrabold tracking-[0.12em] text-white">
                      {pillar.idx}
                    </span>
                  </div>
                  <p className="bn max-w-[580px] text-[16.5px] text-[var(--muted-ink)]">
                    <span className="mb-2 block text-[20px] font-bold text-[var(--navy)]">
                      {pillar.bnTitle}
                    </span>
                    {pillar.bnDesc}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
