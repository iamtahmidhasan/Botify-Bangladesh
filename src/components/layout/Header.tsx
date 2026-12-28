"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  EASE_PRECISION,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Posts" },
  { href: "/campuses", label: "Campuses" },
  { href: "/members", label: "Members" },
];

const MOBILE_NAV_ITEMS = [
  { num: "01", href: "/", label: "Home" },
  { num: "02", href: "/posts", label: "Posts" },
  { num: "03", href: "/campuses", label: "Campuses" },
  { num: "04", href: "/members", label: "Members" },
];

const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfFKi2c4OO0fWoiE0U9MyNN45uCwfNSC16cKgr11rBYXQZuTw/viewform";

export function Header() {
  const router = useRouter();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const handleLogout = async () => {
    await signOut();
    router.refresh();
  };

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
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

  return (
    <>
      <header className="header-seam sticky top-0 z-50 border-b border-[var(--seam)] bg-[rgba(248,246,240,0.97)] shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-xs">
        <div className="wrap flex min-h-[70px] items-center justify-between gap-3.5 py-[7px]">
          <Link
            className="inline-flex flex-none items-center no-underline"
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            aria-label="Botify Bangladesh — home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-transparent.png"
              alt="Botify Bangladesh"
              className="h-[44px] w-auto object-contain max-[400px]:h-[38px] min-[1020px]:h-[48px]"
            />
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-0.5 min-[1020px]:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={
                  item.href === "/"
                    ? () => window.scrollTo({ top: 0, behavior: "instant" })
                    : undefined
                }
                className="chamfer-sm inline-flex min-h-[42px] items-center px-3 py-2.5 text-[14.5px] font-semibold whitespace-nowrap text-[var(--ink)] no-underline transition-colors hover:bg-[#E7EDF6] hover:text-[var(--cobalt)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 min-[1020px]:ml-0">
            {session?.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Open user menu"
                  className="inline-flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[var(--seam-cool)] bg-[var(--panel)] text-sm font-bold text-[var(--navy)] transition-colors hover:border-[var(--cobalt)] focus-visible:outline-3 focus-visible:outline-[var(--sky-deep)]"
                >
                  {session.user.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span>
                      {(session.user.name || session.user.email || "U")
                        .trim()
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  )}
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="min-w-52 bg-white p-1.5">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-2 py-1.5">
                      <p className="truncate text-xs font-semibold text-zinc-900">
                        {session.user.name || "Account"}
                      </p>
                      <p className="truncate text-[11px] font-normal text-zinc-500">
                        {session.user.email}
                      </p>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => router.push("/admin")}
                    className="cursor-pointer gap-2 px-2 py-1.5 text-xs font-medium"
                  >
                    <LayoutDashboard className="size-3.5" />
                    <span>Admin Panel</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => router.push("/admin/profile")}
                    className="cursor-pointer gap-2 px-2 py-1.5 text-xs font-medium"
                  >
                    <User className="size-3.5" />
                    <span>Profile Page</span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    variant="destructive"
                    onClick={handleLogout}
                    className="cursor-pointer gap-2 px-2 py-1.5 text-xs font-medium"
                  >
                    <LogOut className="size-3.5" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <a
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "whitespace-nowrap max-[560px]:px-4 max-[560px]:py-2.5",
                )}
                href={JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="hidden min-[561px]:inline">Join Botify</span>
                <span className="inline min-[561px]:hidden">Join</span>
              </a>
            )}

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobileNav"
              className="chamfer-sm inline-flex size-[46px] flex-none cursor-pointer items-center justify-center border border-[var(--seam-cool)] bg-[var(--panel)] text-[var(--navy)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] min-[1020px]:hidden"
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
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        <ScrollProgressBar />
      </header>

      {/* Full-screen mobile menu below sticky header */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobileNav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_PRECISION }}
            className={cn(
              "fixed inset-x-0 top-[71px] bottom-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-[var(--canvas)] px-5 pt-5 pb-7 min-[1020px]:hidden",
              "bg-[image:linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:112px_112px]"
            )}
          >
            <nav
              className="grid gap-2.5"
              aria-label="Mobile navigation"
            >
              {MOBILE_NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.04 + idx * 0.03,
                    ease: EASE_PRECISION,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => {
                      setMenuOpen(false);
                      if (item.href === "/") {
                        window.scrollTo({ top: 0, behavior: "instant" });
                      }
                    }}
                    className="chamfer-sm font-display flex min-h-[60px] items-center gap-4 border border-[var(--seam)] bg-[var(--panel)] px-[18px] py-3 text-[20px] font-bold text-[var(--navy)] no-underline transition-colors hover:border-[var(--seam-cool)] hover:text-[var(--cobalt)]"
                  >
                    <span className="chamfer-sm font-display flex-none bg-[var(--navy)] px-[9px] py-1.5 text-xs font-extrabold tracking-[0.1em] text-white">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                    <span
                      className="ml-auto text-[19px] text-[var(--cobalt)]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <a
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "mt-5 min-h-[56px] w-full text-base",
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
