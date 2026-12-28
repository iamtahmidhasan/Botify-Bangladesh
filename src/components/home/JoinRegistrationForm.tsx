"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buttonVariants } from "@/components/ui/button";
import { registerMemberAction } from "@/app/(public)/join/actions";
import { cn } from "cn";

export interface JoinCampusOption {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
}

const DEPARTMENTS = [
  "CST (Computer Science & Technology)",
  "ET (Electrical Technology)",
  "ENT (Electronics Technology)",
  "MT (Mechanical Technology)",
  "Mechatronics Technology",
  "Power Technology",
  "Civil Technology",
  "EMT (Electro-Medical Technology)",
  "Other",
];

const SEMESTERS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

export function JoinRegistrationForm({
  campuses,
}: {
  campuses: JoinCampusOption[];
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [campusId, setCampusId] = useState(campuses[0]?.id ?? "OTHER");
  const [rawInstitute, setRawInstitute] = useState("");
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [semester, setSemester] = useState("1st");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    memberCode: string;
    isDuplicate: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await registerMemberAction({
        fullName,
        email,
        phone,
        campusId,
        rawInstitute,
        department,
        semester,
      });

      if (!res.ok) {
        setError(res.error);
        setSubmitting(false);
        return;
      }

      setResult({
        memberCode: res.memberCode,
        isDuplicate: res.isDuplicate,
      });
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="plate guard p-7 sm:p-9">
        <p className="font-display text-xs font-bold tracking-[0.14em] text-[var(--cobalt)] uppercase">
          Registration Complete
        </p>
        <h2 className="bn mt-2 text-2xl font-bold text-[var(--navy)]">
          বটিফাই বাংলাদেশে স্বাগতম!
        </h2>
        <p className="mt-2 text-sm text-[var(--muted-ink)]">
          Your membership application has been recorded. Your campus coordinator will contact you
          on WhatsApp shortly.
        </p>

        <div className="chamfer-sm mt-6 border border-[var(--seam-cool)] bg-[var(--panel-2)] p-5">
          <p className="font-display text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
            Your Official Member ID
          </p>
          <p className="font-display mt-1 text-3xl font-extrabold text-[var(--navy)]">
            {result.memberCode}
          </p>
          {result.isDuplicate && (
            <p className="mt-2 text-xs font-medium text-amber-700">
              Note: A previous entry with this email or phone was detected and flagged for HQ review.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({ variant: "default" })}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="plate guard space-y-5 p-6 sm:p-8">
      <div>
        <h2 className="bn text-xl font-bold text-[var(--navy)]">
          সদস্য নিবন্ধন ফর্ম
        </h2>
        <p className="mt-1 text-sm text-[var(--muted-ink)]">
          100% Free · Non-Political · Open to all Polytechnic departments &amp; semesters.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="chamfer-sm border border-[var(--red)]/40 bg-[var(--red)]/10 px-4 py-3 text-sm text-[var(--red)]"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-[var(--navy)]">
            Full Name *
          </label>
          <Input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 h-10 bg-white"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[var(--navy)]">
            WhatsApp / Phone Number (11 digits) *
          </label>
          <Input
            id="phone"
            type="text"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="mt-1.5 h-10 bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-[var(--navy)]">
          Email Address *
        </label>
        <Input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@gmail.com"
          className="mt-1.5 h-10 bg-white"
        />
      </div>

      <div>
        <label htmlFor="campus" className="block text-xs font-semibold text-[var(--navy)]">
          Polytechnic Institute *
        </label>
        <Select
          value={campusId}
          onValueChange={(v) => {
            if (v) setCampusId(v);
          }}
        >
          <SelectTrigger id="campus" className="mt-1.5 h-10 w-full bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {campuses.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.code} — {c.nameEn}
              </SelectItem>
            ))}
            <SelectItem value="OTHER">My campus is not listed (Other Polytechnic)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {campusId === "OTHER" && (
        <div>
          <label htmlFor="rawInstitute" className="block text-xs font-semibold text-[var(--navy)]">
            Your Polytechnic Institute Name *
          </label>
          <Input
            id="rawInstitute"
            type="text"
            required
            value={rawInstitute}
            onChange={(e) => setRawInstitute(e.target.value)}
            placeholder="e.g. Chattogram Polytechnic Institute"
            className="mt-1.5 h-10 bg-white"
          />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="department" className="block text-xs font-semibold text-[var(--navy)]">
            Department
          </label>
          <Select
            value={department}
            onValueChange={(v) => {
              if (v) setDepartment(v);
            }}
          >
            <SelectTrigger id="department" className="mt-1.5 h-10 w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label htmlFor="semester" className="block text-xs font-semibold text-[var(--navy)]">
            Semester
          </label>
          <Select
            value={semester}
            onValueChange={(v) => {
              if (v) setSemester(v);
            }}
          >
            <SelectTrigger id="semester" className="mt-1.5 h-10 w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SEMESTERS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s} Semester
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "w-full cursor-pointer disabled:opacity-60"
        )}
      >
        {submitting ? "Submitting..." : "Submit Registration"}
      </button>
    </form>
  );
}
