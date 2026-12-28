import * as motion from "motion/react-client";
import {
  Reveal,
  SegBarAnimate,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SPRING_TACTILE } from "@/components/motion/constants";
import { cn } from "cn";

const PROGRAMS = [
  {
    idx: "01",
    title: "Hands-On Workshops",
    cool: false,
    even: false,
    bnDesc:
      "Arduino, ESP32, সেন্সর ইন্টারফেসিং, সার্কিট ও পিসিবি (PCB) ডিজাইন, এমবেডেড প্রোগ্রামিং এবং ৩ডি ক্যাড (CAD) মডেলিংয়ের নিয়মিত ব্যবহারিক সেশন।",
  },
  {
    idx: "02",
    title: "Real-World Projects & Prototypes",
    cool: true,
    even: true,
    bnDesc:
      "দলগতভাবে রোভার, ড্রোন, রোবটিক আর্ম, অটোনোমাস রোবট এবং বাস্তব সমস্যার সমাধানভিত্তিক প্রোটোটাইপ নির্মাণ।",
  },
  {
    idx: "03",
    title: "Campus Network & Mentorship",
    cool: true,
    even: false,
    bnDesc:
      "নিজ ক্যাম্পাসের পাশাপাশি সারাদেশের পলিটেকনিক শিক্ষার্থী ও অভিজ্ঞ সিনিয়র মেন্টরদের সাথে সরাসরি সংযোগ ও কারিগরি সহায়তা।",
  },
  {
    idx: "04",
    title: "National Competitions & Leadership",
    cool: false,
    even: true,
    bnDesc:
      "জাতীয় ও আন্তর্জাতিক রোবটিক্স প্রতিযোগিতার প্রস্তুতি এবং ক্যাম্পাস পর্যায়ে প্রযুক্তি নেতৃত্বের দক্ষতা অর্জন।",
  },
];

export function ProgramsSection() {
  return (
    <section id="programs" className="botify-section field-warm">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                03
              </span>
              Core Programs • <span className="bn">মূল কার্যক্রমসমূহ</span>
            </p>
            <h2 className="sec-heading">
              চারটি মূল<span className="block text-[var(--cobalt)]">কার্যক্রম</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
        </div>

        <StaggerContainer className="grid gap-4 min-[720px]:grid-cols-2 min-[720px]:gap-[18px]">
          {PROGRAMS.map((program) => (
            <StaggerItem key={program.idx}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={SPRING_TACTILE}
                className={cn("plate h-full px-7 pt-7 pb-[30px]", program.cool && "cool")}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "chamfer-sm font-display px-[13px] py-2 text-sm font-extrabold tracking-[0.1em] text-white",
                      program.even ? "bg-[var(--cobalt)]" : "bg-[var(--navy)]"
                    )}
                  >
                    {program.idx}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-[22px] leading-[1.3] font-bold text-[var(--navy)]">
                  {program.title}
                </h3>
                <p className="bn mt-3 text-base text-[var(--muted-ink)]">{program.bnDesc}</p>
                <div className="relative mt-[22px] h-px bg-[var(--seam-cool)]" aria-hidden="true">
                  <span className="absolute top-[-2px] left-0 h-[5px] w-[54px] bg-[var(--sky)]" />
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal y={22} delay={0.1}>
          <motion.figure
            whileHover={{ y: -3 }}
            transition={SPRING_TACTILE}
            className="plate guard mt-[18px] p-3.5"
          >
            <div className="chamfer-sm overflow-hidden bg-[var(--navy)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/asset-4.jpg"
                alt="Botify Bangladesh — Classroom to Innovation, Robotic Arm"
                className="aspect-[828/435] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="font-display flex items-center gap-3.5 px-2 pt-[15px] pb-1 text-[11.5px] font-semibold tracking-[0.14em] text-[var(--navy)] uppercase">
              <span>Classroom to Innovation • Robotic Arm</span>
            </figcaption>
          </motion.figure>
        </Reveal>
      </div>
    </section>
  );
}
