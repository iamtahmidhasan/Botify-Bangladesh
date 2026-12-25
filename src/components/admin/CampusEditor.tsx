"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createCampusAction,
  updateCampusAction,
  type SaveCampusInput,
  type SaveRepInput,
} from "@/app/(admin)/admin/campuses/actions";
import type { RepRole } from "../../../generated/prisma/enums";

export interface CampusEditorInitialData {
  id: string;
  campus: SaveCampusInput;
  reps: SaveRepInput[];
}

export function CampusEditor({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: CampusEditorInitialData;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [campus, setCampus] = useState<SaveCampusInput>(
    initialData?.campus ?? {
      code: "",
      nameBn: "",
      nameEn: "",
      district: "",
      isActive: true,
      monthlyGoal: 15,
      sortOrder: 0,
    }
  );

  const [reps, setReps] = useState<SaveRepInput[]>(
    initialData?.reps ?? [
      {
        role: "COORDINATOR",
        name: "",
        nameBn: "",
        phone: "",
        email: "",
        isActing: true,
        isActive: true,
      },
    ]
  );

  const addRep = (role: RepRole) => {
    setReps((prev) => [
      ...prev,
      {
        role,
        name: "",
        nameBn: "",
        phone: "",
        email: "",
        isActing: true,
        isActive: true,
      },
    ]);
  };

  const updateRep = (idx: number, patch: Partial<SaveRepInput>) => {
    setReps((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const removeRep = (idx: number) => {
    setReps((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const result =
        mode === "create"
          ? await createCampusAction(campus, reps)
          : await updateCampusAction(initialData!.id, campus, reps);

      if (!result.ok) {
        setError(result.error);
        setSaving(false);
        return;
      }

      router.push("/admin/campuses");
      router.refresh();
    } catch {
      setError("Failed to save campus.");
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/campuses"
          className="inline-flex size-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
          aria-label="Back to campuses"
        >
          <ArrowLeft className="size-4" />
        </Link>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
            {mode === "create" ? "New Campus" : `Edit ${campus.code || "Campus"}`}
          </h1>
          <p className="text-xs text-zinc-400">
            Configure campus details and assign Co-ordinator / Assistant representatives.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campus Details Card */}
        <div className="grid gap-4 rounded-xl border border-zinc-200/80 bg-white p-5 sm:grid-cols-2">
          <div>
            <label htmlFor="code" className="block text-xs font-medium text-zinc-600">
              Campus Code <span className="text-red-500">*</span>
            </label>
            <Input
              id="code"
              type="text"
              required
              value={campus.code}
              onChange={(e) =>
                setCampus((p) => ({ ...p, code: e.target.value.toUpperCase() }))
              }
              placeholder="e.g. DPI, TPI, FGPI"
              className="mt-1.5 h-9 bg-white font-mono uppercase"
            />
          </div>

          <div>
            <label htmlFor="district" className="block text-xs font-medium text-zinc-600">
              District (Optional)
            </label>
            <Input
              id="district"
              type="text"
              value={campus.district ?? ""}
              onChange={(e) => setCampus((p) => ({ ...p, district: e.target.value }))}
              placeholder="e.g. Dhaka"
              className="mt-1.5 h-9 bg-white"
            />
          </div>

          <div>
            <label htmlFor="nameEn" className="block text-xs font-medium text-zinc-600">
              Institute Name (English) <span className="text-red-500">*</span>
            </label>
            <Input
              id="nameEn"
              type="text"
              required
              value={campus.nameEn}
              onChange={(e) => setCampus((p) => ({ ...p, nameEn: e.target.value }))}
              placeholder="e.g. Dhaka Polytechnic Institute"
              className="mt-1.5 h-9 bg-white"
            />
          </div>

          <div>
            <label htmlFor="nameBn" className="block text-xs font-medium text-zinc-600">
              Institute Name (Bangla) <span className="text-red-500">*</span>
            </label>
            <Input
              id="nameBn"
              type="text"
              required
              value={campus.nameBn}
              onChange={(e) => setCampus((p) => ({ ...p, nameBn: e.target.value }))}
              placeholder="যেমন: ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট"
              className="bn mt-1.5 h-9 bg-white"
            />
          </div>

          <div>
            <label htmlFor="monthlyGoal" className="block text-xs font-medium text-zinc-600">
              30-Day Target (Members)
            </label>
            <Input
              id="monthlyGoal"
              type="number"
              min={1}
              value={campus.monthlyGoal}
              onChange={(e) =>
                setCampus((p) => ({ ...p, monthlyGoal: Number(e.target.value) || 15 }))
              }
              className="mt-1.5 h-9 bg-white"
            />
          </div>

          <div className="flex items-end pb-2">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={campus.isActive}
                onChange={(e) => setCampus((p) => ({ ...p, isActive: e.target.checked }))}
                className="size-3.5 rounded border-zinc-300 accent-zinc-900"
              />
              <span className="text-xs font-medium text-zinc-700">
                Active (Visible on public network)
              </span>
            </label>
          </div>
        </div>

        {/* Representatives Card */}
        <div className="space-y-4 rounded-xl border border-zinc-200/80 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-zinc-900">
                Campus Representatives
              </h2>
              <p className="text-xs text-zinc-400">
                Add Campus Co-ordinator and Assistant Co-ordinator details.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addRep("COORDINATOR")}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <Plus className="size-3.5" />
                <span>Co-ordinator</span>
              </button>
              <button
                type="button"
                onClick={() => addRep("ASSISTANT")}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <Plus className="size-3.5" />
                <span>Assistant</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {reps.map((rep, idx) => (
              <div
                key={idx}
                className="grid gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/40 p-4 sm:grid-cols-2 lg:grid-cols-5"
              >
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">
                    Role
                  </label>
                  <Select
                    value={rep.role}
                    onValueChange={(v) => {
                      if (v) updateRep(idx, { role: v as RepRole });
                    }}
                  >
                    <SelectTrigger className="mt-1 h-8 w-full bg-white text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="COORDINATOR">Co-ordinator</SelectItem>
                      <SelectItem value="ASSISTANT">Assistant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    value={rep.name}
                    onChange={(e) => updateRep(idx, { name: e.target.value })}
                    placeholder="Name"
                    className="mt-1 h-8 bg-white text-xs md:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">
                    Phone (11 digits)
                  </label>
                  <Input
                    type="text"
                    value={rep.phone ?? ""}
                    onChange={(e) => updateRep(idx, { phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="mt-1 h-8 bg-white text-xs md:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-zinc-500">
                    Gmail
                  </label>
                  <Input
                    type="email"
                    value={rep.email ?? ""}
                    onChange={(e) => updateRep(idx, { email: e.target.value })}
                    placeholder="name@gmail.com"
                    className="mt-1 h-8 bg-white text-xs md:text-xs"
                  />
                </div>

                <div className="flex items-end justify-between gap-2 pb-1">
                  <label className="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-600">
                    <input
                      type="checkbox"
                      checked={rep.isActing}
                      onChange={(e) => updateRep(idx, { isActing: e.target.checked })}
                      className="size-3.5 rounded border-zinc-300 accent-zinc-900"
                    />
                    <span>Acting</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => removeRep(idx)}
                    className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove representative"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {reps.length === 0 && (
              <p className="py-4 text-center text-xs text-zinc-400">
                No representatives assigned yet.
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-lg bg-zinc-900 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : mode === "create" ? "Create Campus" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
