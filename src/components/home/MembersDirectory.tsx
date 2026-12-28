"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EASE_PRECISION,
  SPRING_TACTILE,
} from "@/components/motion/MotionPrimitives";
import { cn } from "cn";

export interface PublicMemberCard {
  id: string;
  memberCode: string;
  fullName: string;
  department: string | null;
  semester: string | null;
  campusId: string | null;
  campusCode: string | null;
  campusName: string;
  status: string;
}

export interface PublicCampusFilterOption {
  id: string;
  code: string;
  nameEn: string;
}

export function MembersDirectory({
  members,
  campuses,
}: {
  members: PublicMemberCard[];
  campuses: PublicCampusFilterOption[];
}) {
  const [query, setQuery] = useState("");
  const [campusFilter, setCampusFilter] = useState("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (campusFilter === "OTHER" && m.campusId !== null) return false;
      if (campusFilter !== "ALL" && campusFilter !== "OTHER" && m.campusId !== campusFilter) {
        return false;
      }
      if (!q) return true;
      const hay = `${m.memberCode} ${m.fullName} ${m.campusCode ?? ""} ${m.campusName} ${m.department ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [members, query, campusFilter]);

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3.5">
        <div className="relative max-w-[440px] flex-[1_1_260px]">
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
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, Member ID, campus or department…"
            aria-label="Search members directory"
            className="chamfer-sm h-auto min-h-[52px] w-full rounded-none border-[var(--seam-cool)] bg-[var(--panel)] py-3 pr-4 pl-[46px] text-base text-[var(--navy)] placeholder:text-[var(--muted-ink)] focus-visible:outline-3 focus-visible:outline-[var(--sky-deep)]"
          />
        </div>

        <Select
          value={campusFilter}
          onValueChange={(v) => {
            if (v) setCampusFilter(v);
          }}
        >
          <SelectTrigger
            aria-label="Filter by campus"
            className="chamfer-sm h-[52px] min-w-[190px] rounded-none border-[var(--seam-cool)] bg-[var(--panel)] px-4 text-sm font-semibold text-[var(--navy)]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Campuses</SelectItem>
            {campuses.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.code} — {c.nameEn}
              </SelectItem>
            ))}
            <SelectItem value="OTHER">Other Polytechnics</SelectItem>
          </SelectContent>
        </Select>

        <p
          className="chamfer-sm inline-flex min-h-[52px] items-center bg-[var(--navy)] px-[18px] py-3 text-[14px] font-semibold text-[#E2E8F0]"
          aria-live="polite"
        >
          <span>
            Showing <b className="text-[var(--sky)]">{filtered.length}</b> of{" "}
            {members.length} members
          </span>
        </p>
      </div>

      {/* Members Card Grid */}
      <motion.div
        layout
        className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((member, idx) => (
            <motion.article
              key={member.id}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              whileHover={{ y: -4 }}
              transition={{
                layout: { duration: 0.28, ease: EASE_PRECISION },
                opacity: { duration: 0.22 },
                y: SPRING_TACTILE,
              }}
              className={cn(
                "plate flex flex-col gap-3.5 px-6 pt-5 pb-6",
                idx % 2 === 1 && "cool"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="chamfer-sm font-display inline-flex items-center bg-[var(--navy)] px-3 py-1.5 text-xs font-extrabold tracking-[0.1em] text-white">
                  {member.memberCode}
                </span>
                <span className="font-display text-[10.5px] font-semibold tracking-[0.12em] text-[var(--cobalt)] uppercase">
                  {member.status === "ADDED_TO_GROUP"
                    ? "Verified"
                    : member.status === "CONTACTED"
                      ? "Contacted"
                      : "Registered"}
                </span>
              </div>

              <div>
                <h2 className="text-[18px] leading-snug font-bold text-[var(--navy)]">
                  {member.fullName}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[var(--muted-ink)]">
                  {member.campusCode ? `${member.campusCode} · ` : ""}
                  {member.campusName}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--seam-cool)] pt-3 text-xs font-semibold text-[var(--muted-ink)]">
                <span>{member.department || "Polytechnic Student"}</span>
                {member.semester && (
                  <span className="text-[var(--navy)]">{member.semester} Sem</span>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="chamfer border border-dashed border-[var(--guard)] bg-[var(--panel)] px-6 py-10 text-center text-[var(--muted-ink)]">
          <p className="bn text-lg font-bold text-[var(--navy)]">
            কোনো মেম্বার পাওয়া যায়নি।
          </p>
          <p className="mt-1.5 text-sm">
            No members match your filter — try clearing the search or selecting All Campuses.
          </p>
        </div>
      )}
    </div>
  );
}
