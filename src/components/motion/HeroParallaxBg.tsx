"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { EASE_PRECISION } from "@/components/motion/constants";

export function HeroParallaxBg() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 60]);
  const bgRotate = useTransform(scrollY, [0, 700], [0, 12]);

  return (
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
  );
}
