"use client";

import {
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "cn";

export const EASE_PRECISION = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.8,
} as const;

const VIEWPORT_CONFIG = {
  once: true,
  amount: "some" as const,
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  x = 0,
  duration = 0.55,
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y, x }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration, delay, ease: EASE_PRECISION }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: EASE_PRECISION }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.075,
  delayChildren = 0.04,
  immediate = false,
}: StaggerContainerProps) {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  x?: number;
}

export function StaggerItem({
  children,
  className,
  y = 18,
  x = 0,
}: StaggerItemProps) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y, x },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.5,
        ease: EASE_PRECISION,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function SegBarAnimate({
  immediate = false,
  delay = 0.1,
}: {
  immediate?: boolean;
  delay?: number;
}) {
  const segments = ["s1", "s2", "s3", "s4"] as const;

  return (
    <div className="seg-bar" aria-hidden="true">
      {segments.map((seg, i) => (
        <motion.i
          key={seg}
          className={cn(seg, "origin-left")}
          initial={{ scaleX: 0, opacity: 0.4 }}
          {...(immediate
            ? { animate: { scaleX: 1, opacity: 1 } }
            : {
                whileInView: { scaleX: 1, opacity: 1 },
                viewport: VIEWPORT_CONFIG,
              })}
          transition={{
            duration: 0.42,
            delay: delay + i * 0.06,
            ease: EASE_PRECISION,
          }}
        />
      ))}
    </div>
  );
}

export function AnimatedCounter({
  value,
  padLength = 2,
}: {
  value: number;
  padLength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: EASE_PRECISION,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(display).padStart(padLength, "0")}
    </span>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[var(--cobalt)] via-[var(--sky-deep)] to-[var(--mint-bright)]"
    />
  );
}
