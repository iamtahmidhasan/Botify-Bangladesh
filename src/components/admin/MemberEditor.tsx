"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createMemberAction,
  updateMemberAction,
} from "@/app/(admin)/admin/members/actions";
import type { MemberStatus } from "../../../generated/prisma/enums";

export interface MemberEditorCampusOption {
  id: string;
  code: string;
  nameEn: string;
}

export interface MemberEditorInitialData {
  id: string;
  memberCode: string;
  fullName: string;
  email: string;
  phone: string;
  campusId: string;
  rawInstitute: string;
  department: string;
  semester: string;
  status: MemberStatus;
  notes: string;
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

export function MemberEditor({
  mode = "create",
  campuses,
  initialData,
}: {
  mode?: "create" | "edit";
  campuses: MemberEditorCampusOption[];
  initialData?: MemberEditorInitialData;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialData?.fullName ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");
  const [campusId, setCampusId] = useState(
    initialData?.campusId ?? campuses[0]?.id ?? "OTHER"
  );
  const [rawInstitute, setRawInstitute] = useState(initialData?.rawInstitute ?? "");
  const [department, setDepartment] = useState(
    initialData?.department || DEPARTMENTS[0]
  );
  const [semester, setSemester] = useState(initialData?.semester || "1st");
  const [status, setStatus] = useState<MemberStatus>(
    initialData?.status ?? "PENDING"
  );
  const [notes, setNotes] = useState(initialData?.notes ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        fullName,
        email,
        phone,
        campusId,
        rawInstitute,
        department,
        semester,
        status,
        notes,
      };

      const res =
        mode === "edit" && initialData
          ? await updateMemberAction(initialData.id, payload)
          : await createMemberAction(payload);

      if (!res.ok) {
        setError(res.error);
        setSaving(false);
        return;
      }

      router.push("/admin/members");
      router.refresh();
    } catch {
      setError("Failed to save member.");
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          {mode === "edit" && initialData
            ? `Edit ${initialData.memberCode}`
            : "New Member"}
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          {mode === "edit"
            ? "Update member details, campus assignment, and status."
            : "Register a polytechnic student directly with auto-generated Member ID."}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-xs font-medium text-zinc-600">
              Full Name <span className="text-red-500">*</span>
            </label>
            <Input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Student full name"
              className="mt-1.5 h-9 bg-white"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-medium text-zinc-600">
              WhatsApp / Phone (11 digits) <span className="text-red-500">*</span>
            </label>
            <Input
              id="phone"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="mt-1.5 h-9 bg-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-zinc-600">
            Email Address <span className="text-red-500">*</span>
          </label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@gmail.com"
            className="mt-1.5 h-9 bg-white"
          />
        </div>

        <div>
          <label htmlFor="campus" className="block text-xs font-medium text-zinc-600">
            Polytechnic Institute <span className="text-red-500">*</span>
          </label>
          <Select
            value={campusId}
            onValueChange={(v) => {
              if (v) setCampusId(v);
            }}
          >
            <SelectTrigger id="campus" className="mt-1.5 h-9 w-full bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {campuses.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.code} — {c.nameEn}
                </SelectItem>
              ))}
              <SelectItem value="OTHER">Other Polytechnic (Not Listed)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {campusId === "OTHER" && (
          <div>
            <label htmlFor="rawInstitute" className="block text-xs font-medium text-zinc-600">
              Polytechnic Institute Name <span className="text-red-500">*</span>
            </label>
            <Input
              id="rawInstitute"
              type="text"
              required
              value={rawInstitute}
              onChange={(e) => setRawInstitute(e.target.value)}
              placeholder="e.g. Chattogram Polytechnic Institute"
              className="mt-1.5 h-9 bg-white"
            />
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="department" className="block text-xs font-medium text-zinc-600">
              Department
            </label>
            <Select
              value={department}
              onValueChange={(v) => {
                if (v) setDepartment(v);
              }}
            >
              <SelectTrigger id="department" className="mt-1.5 h-9 w-full bg-white">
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
            <label htmlFor="semester" className="block text-xs font-medium text-zinc-600">
              Semester
            </label>
            <Select
              value={semester}
              onValueChange={(v) => {
                if (v) setSemester(v);
              }}
            >
              <SelectTrigger id="semester" className="mt-1.5 h-9 w-full bg-white">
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

          <div>
            <label htmlFor="status" className="block text-xs font-medium text-zinc-600">
              Status
            </label>
            <Select
              value={status}
              onValueChange={(v) => {
                if (v) setStatus(v as MemberStatus);
              }}
            >
              <SelectTrigger id="status" className="mt-1.5 h-9 w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="CONTACTED">Contacted</SelectItem>
                <SelectItem value="ADDED_TO_GROUP">Added to Group</SelectItem>
                <SelectItem value="ARCHIVED">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="block text-xs font-medium text-zinc-600">
            Notes (Optional)
          </label>
          <Input
            id="notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any remarks..."
            className="mt-1.5 h-9 bg-white"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-5">
          <Link
            href="/admin/members"
            className="rounded-lg px-3.5 py-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : mode === "edit"
                ? "Save Changes"
                : "Add Member"}
          </button>
        </div>
      </form>
    </div>
  );
}
