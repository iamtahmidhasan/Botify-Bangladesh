"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  AnimatedCounter,
  EASE_PRECISION,
  Reveal,
  SegBarAnimate,
  SPRING_TACTILE,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfFKi2c4OO0fWoiE0U9MyNN45uCwfNSC16cKgr11rBYXQZuTw/viewform";
const GUIDE_URL =
  "https://docs.google.com/document/d/1jtxAm8HtdDNwGT6hBXCS6FHRunbZqpuLUv6dLil0-Gs/edit";

const READOUTS = [
  {
    label: "Campus Units",
    numValue: 11,
    en: "Active polytechnic campuses",
    bn: "১১টি পলিটেকনিক ক্যাম্পাস",
  },
  {
    label: "Representatives",
    numValue: 15,
    en: "Campus representatives",
    bn: "১৫ জন প্রতিনিধি",
  },
  {
    label: "Core Programs",
    numValue: 4,
    en: "Core programs",
    bn: "মূল কার্যক্রম",
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <div ref={sectionRef} className="relative overflow-hidden pt-[46px] min-[760px]:pt-16">
      <motion.img
        src="/images/asset-2.png"
        alt=""
        aria-hidden="true"
        style={{ y: bgY, rotate: bgRotate }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.13, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_PRECISION }}
        className="pointer-events-none absolute top-6 right-[-120px] w-[min(480px,70vw)] select-none"
      />

      <div className="wrap">
        <div className="relative grid gap-10 min-[960px]:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] min-[960px]:items-center min-[960px]:gap-[54px]">
          <div>
            <Reveal immediate y={14} delay={0.02}>
              <p className="chamfer-sm font-display inline-flex max-w-full items-center gap-2.5 border border-[var(--seam-cool)] bg-[var(--panel)] px-3 py-2 text-[10.5px] leading-snug font-semibold tracking-[0.09em] text-[var(--navy)] uppercase sm:gap-3 sm:px-4 sm:py-2.5 sm:text-[11.5px] sm:tracking-[0.14em]">
                <span className="h-3.5 w-[3px] shrink-0 bg-[var(--cobalt)]" aria-hidden="true" />
                <span className="min-w-0">Nationwide Polytechnic Robotics Network</span>
              </p>
            </Reveal>

            <Reveal immediate y={22} delay={0.08}>
              <h1 className="hero-heading">
                রোবটিক্স শিখি,
                <span className="blue">একসাথে গড়ি।</span>
              </h1>
            </Reveal>

            <SegBarAnimate immediate delay={0.18} />

            <Reveal immediate y={18} delay={0.22}>
              <p className="mt-6 max-w-[580px] text-[17.5px] leading-[1.6] font-semibold text-[var(--navy)]">
                100% Non-Political, Free, Hands-On Polytechnic Robotics, Electronics &amp; Practical
                Engineering Community.
              </p>
              <p className="bn mt-3 max-w-[580px] text-[17px] text-[var(--muted-ink)]">
                সারাদেশের পলিটেকনিক শিক্ষার্থীদের জাতীয় রোবটিক্স ও প্রকৌশল নেটওয়ার্ক — বটিফাই
                বাংলাদেশ।
              </p>
            </Reveal>

            <Reveal immediate y={18} delay={0.28}>
              <div className="mt-[30px] flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "flex-[1_1_190px] min-[640px]:min-w-[200px] min-[640px]:flex-none"
                  )}
                  href={JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Botify Bangladesh
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "plate" }),
                    "flex-[1_1_190px] min-[640px]:min-w-[200px] min-[640px]:flex-none"
                  )}
                  href="#programs"
                >
                  Explore Programs
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className={cn(
                    buttonVariants({ variant: "plate" }),
                    "flex-[1_1_190px] min-[640px]:min-w-[200px] min-[640px]:flex-none"
                  )}
                  href={GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="bn">অফিশিয়াল মেম্বার গাইড</span>
                </motion.a>
              </div>
            </Reveal>

            <Reveal immediate y={14} delay={0.34}>
              <p className="font-display mt-7 flex items-center gap-3.5 text-[13px] font-semibold tracking-[0.16em] text-[var(--cobalt)] uppercase">
                Learn • Build • Lead
              </p>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_PRECISION }}
            whileHover={{ y: -4 }}
            className="plate guard px-3.5 pt-3.5 pb-0"
          >
            <div className="font-display flex items-center gap-3.5 px-2 pt-0.5 pb-[13px] text-[11.5px] font-bold tracking-[0.15em] text-[var(--navy)] uppercase">
              <span>Botify Bangladesh</span>
              <span className="dial ml-auto" aria-hidden="true" />
            </div>
            <div className="chamfer-sm relative overflow-hidden bg-[var(--navy)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/asset-3.jpg"
                alt="Botify Bangladesh — Nationwide Polytechnic Robotics Network"
                className="aspect-[828/760] w-full object-cover object-[center_42%] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-[18px] gap-y-1.5 px-2 pt-[15px] pb-[17px] text-[13.5px] text-[var(--muted-ink)]">
              <b className="font-bold text-[var(--navy)]">100% Non-Political · Free</b>
              <span>Open to all departments &amp; semesters</span>
            </div>
          </motion.div>
        </div>

        <StaggerContainer
          immediate
          stagger={0.09}
          delayChildren={0.28}
          className="relative mt-12 mb-[58px] grid gap-3 min-[700px]:grid-cols-3 min-[700px]:gap-3.5"
        >
          {READOUTS.map((item) => (
            <StaggerItem key={item.label}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={SPRING_TACTILE}
                className="plate h-full px-6 pt-6 pb-[22px]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-[10.5px] font-semibold tracking-[0.15em] text-[var(--muted-ink)] uppercase">
                    {item.label}
                  </span>
                </div>
                <b className="font-display mt-2.5 block text-[clamp(40px,6vw,54px)] leading-none font-extrabold text-[var(--navy)]">
                  <AnimatedCounter value={item.numValue} />
                </b>
                <span className="mt-[11px] block text-sm leading-[1.55] font-semibold text-[var(--muted-ink)]">
                  {item.en}
                  <br />
                  <span className="bn font-medium">{item.bn}</span>
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
