"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/ui/input";
import {
  EASE_PRECISION,
  Reveal,
  SegBarAnimate,
  SPRING_TACTILE,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

interface Campus {
  code: string;
  nameBn: string;
  nameEn: string;
  coordinator: string;
  coordinatorBn?: boolean;
  assistant: string | null;
  assistantBnPrefix?: string;
  searchKeywords: string;
  cool?: boolean;
}

const CAMPUSES: Campus[] = [
  {
    code: "DPI",
    nameBn: "ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Dhaka Polytechnic Institute",
    coordinator: "MD SIAM",
    assistant: "Saimun Shikdar",
    assistantBnPrefix: "সাইমুন শিকদার",
    searchKeywords:
      "dpi dhaka polytechnic institute ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট md siam সাইমুন শিকদার saimun shikdar",
  },
  {
    code: "DMPI",
    nameBn: "ঢাকা সরকারি মহিলা পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Dhaka Govt. Mohila Polytechnic Institute",
    coordinator: "সালেহা হাওলাদার স্নেহা",
    coordinatorBn: true,
    assistant: "Alfia Islam Araddho",
    searchKeywords:
      "dmpi dhaka govt mohila polytechnic institute ঢাকা সরকারি মহিলা পলিটেকনিক ইনস্টিটিউট সালেহা হাওলাদার স্নেহা saleha howlader sneha alfia islam araddho",
    cool: true,
  },
  {
    code: "MPI",
    nameBn: "ময়মনসিংহ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Mymensingh Polytechnic Institute",
    coordinator: "মোঃ আশরাফুল ইসলাম",
    coordinatorBn: true,
    assistant: null,
    searchKeywords:
      "mpi mymensingh polytechnic institute ময়মনসিংহ সরকারি পলিটেকনিক ইনস্টিটিউট মোঃ আশরাফুল ইসলাম md ashraful islam",
  },
  {
    code: "RPI",
    nameBn: "রংপুর সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Rangpur Polytechnic Institute",
    coordinator: "মো: আলফারাবি",
    coordinatorBn: true,
    assistant: "Md Arafat Rahman",
    searchKeywords:
      "rpi rangpur polytechnic institute রংপুর সরকারি পলিটেকনিক ইনস্টিটিউট মো: আলফারাবি md alfarabi md arafat rahman",
    cool: true,
  },
  {
    code: "BPI",
    nameBn: "বগুড়া সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Bogra Polytechnic Institute",
    coordinator: "Md Mockaddes Ali",
    assistant: null,
    searchKeywords:
      "bpi bogra polytechnic institute বগুড়া সরকারি পলিটেকনিক ইনস্টিটিউট md mockaddes ali",
  },
  {
    code: "CNPI",
    nameBn: "চাঁপাইনবাবগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Chapainawabganj Polytechnic Institute",
    coordinator: "MD. SAKIB AL HASAN",
    assistant: "MD. SHAHRIAR KABIR",
    searchKeywords:
      "cnpi chapainawabganj polytechnic institute চাঁপাইনবাবগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট md sakib al hasan md shahriar kabir",
    cool: true,
  },
  {
    code: "FPI",
    nameBn: "ফরিদপুর পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Faridpur Polytechnic Institute",
    coordinator: "Rohit Poddar",
    assistant: null,
    searchKeywords:
      "fpi faridpur polytechnic institute ফরিদপুর পলিটেকনিক ইনস্টিটিউট rohit poddar",
  },
  {
    code: "FGPI",
    nameBn: "ফেনী সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Feni Govt. Polytechnic Institute",
    coordinator: "Fokrul Islam Manik",
    assistant: null,
    searchKeywords:
      "fgpi feni govt polytechnic institute ফেনী সরকারি পলিটেকনিক ইনস্টিটিউট fokrul islam manik",
    cool: true,
  },
  {
    code: "MGPI",
    nameBn: "মুন্সীগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট",
    nameEn: "Munshiganj Polytechnic Institute",
    coordinator: "Md Nahid Nahiyan",
    assistant: null,
    searchKeywords:
      "mgpi munshiganj polytechnic institute মুন্সীগঞ্জ সরকারি পলিটেকনিক ইনস্টিটিউট md nahid nahiyan",
  },
  {
    code: "SIMT",
    nameBn: "সাইক ইনস্টিটিউট অব ম্যানেজমেন্ট অ্যান্ড টেকনোলজি (SIMT)",
    nameEn: "SIMT",
    coordinator: "Shafayat Jamil",
    assistant: null,
    searchKeywords:
      "simt saic institute of management and technology সাইক ইনস্টিটিউট অব ম্যানেজমেন্ট অ্যান্ড টেকনোলজি shafayat jamil",
    cool: true,
  },
  {
    code: "CPI",
    nameBn: "সিপিআই পলিটেকনিক ইনস্টিটিউট (CPI)",
    nameEn: "CPI Polytechnic Institute",
    coordinator: "Mishan Chakma",
    assistant: null,
    searchKeywords:
      "cpi cpi polytechnic institute সিপিআই পলিটেকনিক ইনস্টিটিউট mishan chakma",
  },
];

export function CampusNetworkSection() {
  const [query, setQuery] = useState("");

  const { filtered, totalReps } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CAMPUSES.filter((c) => {
      if (!q) return true;
      const hay = `${c.searchKeywords} ${c.nameBn} ${c.nameEn} ${c.coordinator} ${c.assistant ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
    const reps = list.reduce((acc, c) => acc + 1 + (c.assistant ? 1 : 0), 0);
    return { filtered: list, totalReps: reps };
  }, [query]);

  return (
    <section id="campuses" className="botify-section field-cool">
      <div className="wrap">
        <div className="relative mb-[42px]">
          <Reveal y={16}>
            <p className="font-display mb-[18px] flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
              <span className="chamfer-sm bg-[var(--navy)] px-2.5 py-1.5 font-extrabold tracking-[0.1em] text-white">
                04
              </span>
              Campus Network • <span className="bn">ক্যাম্পাস নেটওয়ার্ক</span>
            </p>
            <h2 className="sec-heading">
              ১১টি পলিটেকনিক,<span className="block text-[var(--cobalt)]">১৫ জন প্রতিনিধি</span>
            </h2>
          </Reveal>
          <SegBarAnimate />
          <Reveal y={14} delay={0.1}>
            <p className="bn mt-[18px] max-w-[700px] text-[17px] text-[var(--muted-ink)]">
              সারাদেশের ১১টি পলিটেকনিক ইনস্টিটিউটে বটিফাই বাংলাদেশের সক্রিয় ক্যাম্পাস নেটওয়ার্ক —
              প্রতিটি ক্যাম্পাসে ভারপ্রাপ্ত কো-অর্ডিনেটর, এবং তালিকাভুক্ত ক্যাম্পাসগুলোতে সহকারী
              কো-অর্ডিনেটর।
            </p>
          </Reveal>
        </div>

        <div className="mb-[22px] flex flex-wrap items-center gap-3.5">
          <div className="relative max-w-[540px] flex-[1_1_280px]">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 z-10 size-[18px] -translate-y-1/2 text-[var(--cobalt)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <Input
              id="campusSearch"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by code, institute or representative…"
              aria-label="Search campuses by code, institute name or representative"
              className="chamfer-sm h-auto min-h-[56px] w-full rounded-none border-[var(--seam-cool)] bg-[var(--panel)] py-3.5 pr-4 pl-[47px] text-base text-[var(--navy)] placeholder:text-[var(--muted-ink)] focus-visible:outline-3 focus-visible:outline-[var(--sky-deep)]"
            />
          </div>

          <p
            className="chamfer-sm inline-flex items-center gap-[11px] bg-[var(--navy)] px-[18px] py-[13px] text-[14.5px] font-semibold text-[#E2E8F0]"
            aria-live="polite"
          >
            <span>
              Showing <b className="text-[var(--sky)]">{filtered.length}</b> of {CAMPUSES.length}{" "}
              campuses · <b className="text-[var(--sky)]">{totalReps}</b> representatives
            </span>
          </p>
        </div>

        <motion.div
          layout
          className="grid gap-3.5 min-[720px]:grid-cols-2 min-[1080px]:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((campus) => (
              <motion.article
                key={campus.code}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                whileHover={{ y: -4 }}
                transition={{
                  layout: { duration: 0.3, ease: EASE_PRECISION },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.25 },
                  y: SPRING_TACTILE,
                }}
                className={cn(
                  "plate flex flex-col gap-[15px] px-6 pt-6 pb-[22px]",
                  campus.cool && "cool"
                )}
              >
              <div className="flex items-center gap-3">
                <span className="chamfer-sm font-display inline-flex min-h-10 items-center bg-[var(--navy)] px-[15px] py-2 text-[15px] font-extrabold tracking-[0.1em] text-white">
                  {campus.code}
                </span>
              </div>

              <div>
                <p className="bn text-[19px] leading-[1.45] font-bold text-[var(--navy)]">
                  {campus.nameBn}
                </p>
                <p className="mt-[5px] text-sm font-semibold text-[var(--muted-ink)]">
                  {campus.nameEn}
                </p>
              </div>

              <div className="border-t border-[var(--seam-cool)] pt-[13px]">
                <p className="font-display text-[10.5px] font-semibold tracking-[0.13em] text-[var(--cobalt)] uppercase">
                  Campus Co-ordinator (Acting)
                </p>
                <p
                  className={cn(
                    "mt-1.5 text-base leading-[1.5] font-semibold break-words text-[var(--navy)]",
                    campus.coordinatorBn && "bn"
                  )}
                >
                  {campus.coordinator}
                </p>
              </div>

              <div className="border-t border-[var(--seam-cool)] pt-[13px]">
                <p className="font-display text-[10.5px] font-semibold tracking-[0.13em] text-[var(--cobalt)] uppercase">
                  Assistant Co-ordinator (Acting)
                </p>
                {campus.assistant ? (
                  <p className="mt-1.5 text-base leading-[1.5] font-semibold break-words text-[var(--navy)]">
                    {campus.assistantBnPrefix && (
                      <>
                        <span className="bn">{campus.assistantBnPrefix}</span>{" "}
                        ({campus.assistant})
                      </>
                    )}
                    {!campus.assistantBnPrefix && campus.assistant}
                  </p>
                ) : (
                  <p className="mt-1.5 text-base leading-[1.5] font-medium text-[var(--muted-ink)]">
                    —
                  </p>
                )}
              </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_PRECISION }}
              className="chamfer border border-dashed border-[var(--guard)] bg-[var(--panel)] px-6 py-[38px] text-center text-[var(--muted-ink)]"
            >
              <p className="bn text-lg font-bold text-[var(--navy)]">
                কোনো ক্যাম্পাস পাওয়া যায়নি।
              </p>
              <p className="mt-2">
                No campus matches your search — try a code like DPI, or an institute name.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
