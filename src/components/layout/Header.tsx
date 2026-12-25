"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { EASE_PRECISION, ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#pillars", label: "Pillars" },
  { href: "#programs", label: "Programs" },
  { href: "#campuses", label: "Campus Network" },
  { href: "#conduct", label: "Code of Conduct" },
];

const MOBILE_NAV_ITEMS = [
  { num: "01", href: "#about", label: "About" },
  { num: "02", href: "#pillars", label: "Pillars" },
  { num: "03", href: "#programs", label: "Programs" },
  { num: "04", href: "#campuses", label: "Campus Network" },
  { num: "05", href: "#conduct", label: "Code of Conduct" },
  { num: "06", href: "#tech-fact", label: "Tech Fact" },
  { num: "07", href: "#store", label: "Hardware & Kits" },
  { num: "08", href: "#assets", label: "Brand Assets" },
];

const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfFKi2c4OO0fWoiE0U9MyNN45uCwfNSC16cKgr11rBYXQZuTw/viewform";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    if (menuOpen) {
      closeBtnRef.current?.focus({ preventScroll: true });
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1020 && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header className="header-seam sticky top-0 z-50 border-b border-[var(--seam)] bg-[rgba(248,246,240,0.97)] shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-xs">
        <div className="wrap flex min-h-[70px] items-center justify-between gap-3.5 py-[7px]">
          <a
            className="inline-flex flex-none items-center no-underline"
            href="#top"
            aria-label="Botify Bangladesh — home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-transparent.png"
              alt="Botify Bangladesh"
              className="h-[44px] w-auto object-contain max-[400px]:h-[38px] min-[1020px]:h-[48px]"
            />
          </a>

          <nav
            className="hidden flex-1 items-center justify-center gap-0.5 min-[1020px]:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="chamfer-sm inline-flex min-h-[42px] items-center px-3 py-2.5 text-[14.5px] font-semibold whitespace-nowrap text-[var(--ink)] no-underline transition-colors hover:bg-[#E7EDF6] hover:text-[var(--cobalt)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 min-[1020px]:ml-0">
            <a
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "whitespace-nowrap max-[560px]:px-4 max-[560px]:py-2.5"
              )}
              href={JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hidden min-[561px]:inline">Join Botify</span>
              <span className="inline min-[561px]:hidden">Join</span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobileNav"
              className="chamfer-sm inline-flex size-[46px] flex-none items-center justify-center border border-[var(--seam-cool)] bg-[var(--panel)] text-[var(--navy)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] min-[1020px]:hidden"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <ScrollProgressBar />
      </header>

      {/* Off-canvas full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobileNav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ duration: 0.34, ease: EASE_PRECISION }}
            className={cn(
              "fixed inset-0 z-100 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-[var(--canvas)] px-5 pt-3.5 pb-7 min-[1020px]:hidden",
              "bg-[image:linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:112px_112px]"
            )}
          >
        <div className="flex min-h-[70px] items-center justify-between gap-3.5">
          <span className="inline-flex flex-none items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-transparent.png"
              alt="Botify Bangladesh"
              className="h-[48px] w-auto max-w-[calc(100vw-150px)] object-contain"
            />
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="chamfer-sm inline-flex size-12 flex-none items-center justify-center border border-[var(--seam-cool)] bg-[var(--panel)] text-[var(--navy)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="mt-[18px] grid gap-2.5" aria-label="Mobile navigation">
          {MOBILE_NAV_ITEMS.map((item, idx) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: 0.06 + idx * 0.035, ease: EASE_PRECISION }}
              className="chamfer-sm font-display flex min-h-[64px] items-center gap-4 border border-[var(--seam)] bg-[var(--panel)] px-[18px] py-3 text-[22px] font-bold text-[var(--navy)] no-underline transition-colors hover:border-[var(--seam-cool)] hover:text-[var(--cobalt)]"
            >
              <span className="chamfer-sm font-display flex-none bg-[var(--navy)] px-[9px] py-1.5 text-xs font-extrabold tracking-[0.1em] text-white">
                {item.num}
              </span>
              <span>{item.label}</span>
              <span className="ml-auto text-[19px] text-[var(--cobalt)]" aria-hidden="true">
                →
              </span>
            </motion.a>
          ))}
        </nav>

        <a
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "mt-5 min-h-[56px] w-full text-base"
          )}
          href={JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Join Botify Bangladesh
        </a>

        <div className="mt-auto pt-[30px]">
          <p className="font-display mb-2 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
            Official Channels
          </p>
          <a
            href="mailto:botifybd@gmail.com"
            className="flex min-h-[46px] items-center gap-2.5 border-b border-[rgba(15,23,42,0.1)] py-1.5 text-[15.5px] font-semibold break-all text-[var(--ink)] no-underline hover:text-[var(--cobalt)]"
          >
            botifybd@gmail.com
          </a>
          <a
            href="https://www.facebook.com/botifybd/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center gap-2.5 border-b border-[rgba(15,23,42,0.1)] py-1.5 text-[15.5px] font-semibold break-all text-[var(--ink)] no-underline hover:text-[var(--cobalt)]"
          >
            facebook.com/botifybd
          </a>
          <a
            href="https://www.instagram.com/botifybd/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center gap-2.5 border-b border-[rgba(15,23,42,0.1)] py-1.5 text-[15.5px] font-semibold break-all text-[var(--ink)] no-underline hover:text-[var(--cobalt)]"
          >
            instagram.com/botifybd
          </a>
          <a
            href="https://botifybd.store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center gap-2.5 border-b border-[rgba(15,23,42,0.1)] py-1.5 text-[15.5px] font-semibold break-all text-[var(--ink)] no-underline hover:text-[var(--cobalt)]"
          >
            botifybd.store
          </a>
          <p className="font-display mt-5 text-[13px] font-semibold tracking-[0.14em] text-[var(--cobalt)] uppercase">
            Learn • Build • Lead
          </p>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
