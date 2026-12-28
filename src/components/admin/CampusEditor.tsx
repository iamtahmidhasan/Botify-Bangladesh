"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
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

  const addRep = () => {
    setReps((prev) => [
      ...prev,
      {
        role: prev.some((r) => r.role === "COORDINATOR") ? "ASSISTANT" : "COORDINATOR",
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
    <div className="max-w-2xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          {mode === "create" ? "New Campus" : `Edit ${campus.code || "Campus"}`}
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          Campus information and assigned representatives.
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

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Campus Details */}
        <section className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-[140px_minmax(0,1fr)]">
            <div>
              <label htmlFor="code" className="block text-xs font-medium text-zinc-600">
                Code <span className="text-red-500">*</span>
              </label>
              <Input
                id="code"
                type="text"
                required
                value={campus.code}
                onChange={(e) =>
                  setCampus((p) => ({ ...p, code: e.target.value.toUpperCase() }))
                }
                placeholder="DPI"
                className="mt-1.5 h-9 bg-white font-mono uppercase"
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
                placeholder="Dhaka Polytechnic Institute"
                className="mt-1.5 h-9 bg-white"
              />
            </div>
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
              placeholder="ঢাকা সরকারি পলিটেকনিক ইনস্টিটিউট"
              className="bn mt-1.5 h-9 bg-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="district" className="block text-xs font-medium text-zinc-600">
                District
              </label>
              <Input
                id="district"
                type="text"
                value={campus.district ?? ""}
                onChange={(e) => setCampus((p) => ({ ...p, district: e.target.value }))}
                placeholder="Dhaka"
                className="mt-1.5 h-9 bg-white"
              />
            </div>

            <div>
              <label htmlFor="monthlyGoal" className="block text-xs font-medium text-zinc-600">
                30-Day Target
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
          </div>

          <label className="flex cursor-pointer items-center gap-2 pt-1">
            <input
              type="checkbox"
              checked={campus.isActive}
              onChange={(e) => setCampus((p) => ({ ...p, isActive: e.target.checked }))}
              className="size-3.5 rounded border-zinc-300 accent-zinc-900"
            />
            <span className="text-xs text-zinc-600">Active on public campus network</span>
          </label>
        </section>

        {/* Representatives */}
        <section className="space-y-4 border-t border-zinc-100 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium text-zinc-900">Representatives</h2>
              <p className="text-xs text-zinc-400">
                Co-ordinator and Assistant details for this campus.
              </p>
            </div>

            <button
              type="button"
              onClick={addRep}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <Plus className="size-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="divide-y divide-zinc-100">
            {reps.map((rep, idx) => (
              <div key={idx} className="space-y-3 py-4 first:pt-1 last:pb-1">
                <div className="flex items-center justify-between gap-3">
                  <Select
                    value={rep.role}
                    onValueChange={(v) => {
                      if (v) updateRep(idx, { role: v as RepRole });
                    }}
                  >
                    <SelectTrigger className="h-8 w-40 bg-white text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="COORDINATOR">Co-ordinator</SelectItem>
                      <SelectItem value="ASSISTANT">Assistant</SelectItem>
                    </SelectContent>
                  </Select>

                  <button
                    type="button"
                    onClick={() => removeRep(idx)}
                    className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove representative"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Input
                    type="text"
                    value={rep.name}
                    onChange={(e) => updateRep(idx, { name: e.target.value })}
                    placeholder="Full name"
                    className="h-9 bg-white"
                  />
                  <Input
                    type="text"
                    value={rep.phone ?? ""}
                    onChange={(e) => updateRep(idx, { phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="h-9 bg-white"
                  />
                  <Input
                    type="email"
                    value={rep.email ?? ""}
                    onChange={(e) => updateRep(idx, { email: e.target.value })}
                    placeholder="name@gmail.com"
                    className="h-9 bg-white"
                  />
                </div>
              </div>
            ))}

            {reps.length === 0 && (
              <p className="py-6 text-center text-xs text-zinc-400">
                No representatives added yet.
              </p>
            )}
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-5">
          <Link
            href="/admin/campuses"
            className="rounded-lg px-3.5 py-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : mode === "create" ? "Create Campus" : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
