"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { signIn, signOut, useSession } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import {
  EASE_PRECISION,
  Reveal,
  SegBarAnimate,
  SPRING_TACTILE,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

export default function LoginPage() {
  const { data: session, isPending } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (result?.error) {
        setError(result.error.message || "Failed to sign in with Google.");
        setIsLoading(false);
      }
    } catch {
      setError("Something went wrong while signing in with Google.");
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signOut();
    } catch {
      setError("Failed to sign out.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[var(--canvas)]">
      {/* Subtle watermark */}
      <motion.img
        src="/images/asset-2.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_PRECISION }}
        className="pointer-events-none fixed top-12 right-[-120px] w-[min(460px,68vw)] select-none"
      />

      {/* Top minimal bar */}
      <header className="header-seam relative z-10 border-b border-[var(--seam)] bg-[rgba(248,246,240,0.94)] backdrop-blur-xs">
        <div className="wrap flex min-h-[70px] items-center justify-between gap-4 py-2">
          <Link
            href="/"
            className="inline-flex items-center no-underline"
            aria-label="Botify Bangladesh — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-transparent.png"
              alt="Botify Bangladesh"
              className="h-[42px] w-auto object-contain sm:h-[46px]"
            />
          </Link>

          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "plate", size: "sm" }),
              "gap-2 whitespace-nowrap"
            )}
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 items-center py-10 sm:py-16">
        <div className="wrap w-full">
          <div className="grid items-center gap-10 min-[960px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] min-[960px]:gap-[54px]">
            {/* Left column: Botify identity & context */}
            <div className="min-w-0">
              <Reveal immediate y={20} delay={0.04}>
                <h1 className="sec-heading !text-[clamp(34px,5.6vw,54px)]">
                  বটিফাই বাংলাদেশে
                  <span className="block text-[var(--cobalt)]">লগইন করুন।</span>
                </h1>
              </Reveal>

              <SegBarAnimate immediate delay={0.16} />

              <Reveal immediate y={16} delay={0.22}>
                <p className="mt-6 max-w-[540px] text-[17px] leading-[1.6] font-semibold text-[var(--navy)]">
                  Sign in securely with your Google account to access your Botify Bangladesh
                  community profile and portal features.
                </p>
                <p className="bn mt-3 max-w-[540px] text-[16.5px] text-[var(--muted-ink)]">
                  সারাদেশের পলিটেকনিক শিক্ষার্থীদের ১০০% অরাজনৈতিক ও সম্পূর্ণ ফ্রি রোবটিক্স
                  নেটওয়ার্ক।
                </p>
              </Reveal>

              <Reveal immediate y={14} delay={0.28}>
                <p className="font-display mt-7 text-[13px] font-semibold tracking-[0.16em] text-[var(--cobalt)] uppercase">
                  Learn • Build • Lead
                </p>
              </Reveal>
            </div>

            {/* Right column: Hardware-styled Auth Gate Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_PRECISION }}
              className="plate guard min-w-0 p-6 sm:p-8"
            >
              <div className="font-display flex items-center gap-3.5 border-b border-[var(--seam-cool)] pb-4 text-[11.5px] font-bold tracking-[0.15em] text-[var(--navy)] uppercase">
                <span>Authentication Gate</span>
                <span className="dial ml-auto" aria-hidden="true" />
              </div>

              <div className="mt-6">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--navy)]">
                  {session?.user ? "Active Session" : "Welcome Back"}
                </h2>
                <p className="mt-1.5 text-[15px] text-[var(--muted-ink)]">
                  {session?.user
                    ? "You are currently signed in to Botify Bangladesh."
                    : "Use your Google account for instant, passwordless sign-in."}
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="chamfer-sm mt-5 border border-[var(--red)]/40 bg-[var(--red)]/10 px-4 py-3 text-sm font-medium text-[var(--red)]"
                >
                  {error}
                </div>
              )}

              <div className="mt-7">
                {isPending ? (
                  <div className="chamfer-sm flex min-h-[54px] items-center justify-center border border-[var(--seam-cool)] bg-[var(--panel-2)] px-4 py-3 text-sm font-semibold text-[var(--muted-ink)]">
                    Checking authentication session...
                  </div>
                ) : session?.user ? (
                  <div className="space-y-4">
                    <div className="chamfer-sm border border-[var(--seam-cool)] bg-[var(--panel-2)] p-4">
                      <p className="font-display text-[11px] font-semibold tracking-[0.14em] text-[var(--cobalt)] uppercase">
                        Verified Member
                      </p>
                      <p className="mt-1 text-base font-bold text-[var(--navy)]">
                        {session.user.name || "Signed in"}
                      </p>
                      <p className="mt-0.5 text-sm break-all text-[var(--muted-ink)]">
                        {session.user.email}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Link
                        href="/"
                        className={cn(
                          buttonVariants({ variant: "default" }),
                          "w-full text-center"
                        )}
                      >
                        Go to Home
                      </Link>
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_TACTILE}
                        type="button"
                        onClick={handleSignOut}
                        disabled={isLoading}
                        className={cn(
                          buttonVariants({ variant: "plate" }),
                          "w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                        )}
                      >
                        {isLoading ? "Signing out..." : "Sign out"}
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    aria-busy={isLoading}
                    className={cn(
                      buttonVariants({ variant: "navy", size: "lg" }),
                      "min-h-[56px] w-full cursor-pointer gap-3 text-base disabled:cursor-not-allowed disabled:opacity-60"
                    )}
                  >
                    <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    <span>{isLoading ? "Redirecting to Google..." : "Continue with Google"}</span>
                  </motion.button>
                )}
              </div>

              <div className="mt-6 border-t border-[var(--seam-cool)] pt-4 text-center text-xs font-medium text-[var(--muted-ink)]">
                Google OAuth Only · Secured by Better Auth
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
