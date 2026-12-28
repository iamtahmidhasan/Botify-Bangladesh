"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Download, Pencil, Plus, Trash2 } from "lucide-react";
import {
  deleteCampusAction,
  seedDefaultCampusesAction,
  toggleCampusActiveAction,
} from "@/app/(admin)/admin/campuses/actions";
import { cn } from "cn";

export interface CampusListItem {
  id: string;
  code: string;
  nameBn: string;
  nameEn: string;
  isActive: boolean;
  monthlyGoal: number;
  coordinatorName: string | null;
  assistantName: string | null;
}

export function CampusesTable({
  initialCampuses,
}: {
  initialCampuses: CampusListItem[];
}) {
  const router = useRouter();
  const [campuses, setCampuses] = useState(initialCampuses);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const counts = useMemo(() => {
    return {
      ALL: campuses.length,
      ACTIVE: campuses.filter((c) => c.isActive).length,
      INACTIVE: campuses.filter((c) => !c.isActive).length,
    };
  }, [campuses]);

  const FILTER_TABS: { value: "ALL" | "ACTIVE" | "INACTIVE"; label: string }[] = [
    { value: "ALL", label: "All" },
    { value: "ACTIVE", label: "Active" },
    { value: "INACTIVE", label: "Inactive" },
  ];

  const filtered = useMemo(() => {
    return campuses.filter((c) => {
      if (filter === "ACTIVE" && !c.isActive) return false;
      if (filter === "INACTIVE" && c.isActive) return false;
      return true;
    });
  }, [campuses, filter]);

  const handleToggleActive = async (campus: CampusListItem) => {
    const next = !campus.isActive;
    setBusyId(campus.id);
    try {
      const res = await toggleCampusActiveAction(campus.id, next);
      if (res.ok) {
        setCampuses((prev) =>
          prev.map((c) => (c.id === campus.id ? { ...c, isActive: next } : c))
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (campus: CampusListItem) => {
    if (!window.confirm(`Delete campus "${campus.code} — ${campus.nameEn}"?`)) return;
    setBusyId(campus.id);
    try {
      const res = await deleteCampusAction(campus.id);
      if (res.ok) {
        setCampuses((prev) => prev.filter((c) => c.id !== campus.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await seedDefaultCampusesAction();
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Status Tabs (single-line scrollable) + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-2">
        <div
          role="tablist"
          aria-label="Filter campuses by status"
          className="flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.value)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
                    : "rounded-lg border-b-2 border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[11px] tabular-nums",
                    isActive ? "text-zinc-700" : "text-zinc-400"
                  )}
                >
                  {counts[tab.value]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {campuses.length === 0 && (
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50"
            >
              <Download className="size-3.5" />
              <span>{seeding ? "Importing..." : "Import Default 11"}</span>
            </button>
          )}

          <Link
            href="/admin/campuses/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Plus className="size-3.5" />
            <span>New Campus</span>
          </Link>
        </div>
      </div>

      {/* Mobile Cards (< md) */}
      <div className="space-y-3 md:hidden">
        {filtered.map((campus) => (
          <div
            key={campus.id}
            className="space-y-3 rounded-xl border border-zinc-200/80 bg-white p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800">
                {campus.code}
              </span>

              <button
                type="button"
                disabled={busyId === campus.id}
                onClick={() => handleToggleActive(campus)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600 disabled:opacity-50"
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    campus.isActive ? "bg-emerald-500" : "bg-zinc-300"
                  )}
                />
                <span>{campus.isActive ? "Active" : "Inactive"}</span>
              </button>
            </div>

            <div>
              <Link
                href={`/admin/campuses/${campus.id}/edit`}
                className="text-sm font-medium text-zinc-900 hover:underline"
              >
                {campus.nameEn}
              </Link>
              <p className="bn mt-0.5 text-xs text-zinc-400">{campus.nameBn}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-zinc-100 pt-2.5 text-xs">
              <div>
                <p className="text-[11px] text-zinc-400">Co-ordinator</p>
                <p className="mt-0.5 font-medium text-zinc-700">
                  {campus.coordinatorName || "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">Assistant</p>
                <p className="mt-0.5 font-medium text-zinc-700">
                  {campus.assistantName || "—"}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1 border-t border-zinc-100 pt-2">
              <Link
                href={`/admin/campuses/${campus.id}/edit`}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                aria-label={`Edit ${campus.code}`}
              >
                <Pencil className="size-3.5" />
              </Link>
              <button
                type="button"
                disabled={busyId === campus.id}
                onClick={() => handleDelete(campus)}
                className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                aria-label={`Delete ${campus.code}`}
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-10 text-center text-xs text-zinc-400">
            No campuses found.
          </div>
        )}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="hidden overflow-hidden rounded-xl border border-zinc-200/80 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                <th className="py-3 pr-3 pl-5 font-medium">Code</th>
                <th className="px-3 py-3 font-medium">Institute</th>
                <th className="px-3 py-3 font-medium">Co-ordinator</th>
                <th className="px-3 py-3 font-medium">Assistant</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="py-3 pr-5 pl-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtered.map((campus) => (
                <tr key={campus.id} className="group hover:bg-zinc-50/60">
                  <td className="py-3.5 pr-3 pl-5">
                    <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800">
                      {campus.code}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <Link
                      href={`/admin/campuses/${campus.id}/edit`}
                      className="text-sm font-medium text-zinc-900 hover:underline"
                    >
                      {campus.nameEn}
                    </Link>
                    <p className="bn text-xs text-zinc-400">{campus.nameBn}</p>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-zinc-700">
                    {campus.coordinatorName || "—"}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-zinc-500">
                    {campus.assistantName || "—"}
                  </td>
                  <td className="px-3 py-3.5">
                    <button
                      type="button"
                      disabled={busyId === campus.id}
                      onClick={() => handleToggleActive(campus)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 disabled:opacity-50"
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          campus.isActive ? "bg-emerald-500" : "bg-zinc-300"
                        )}
                      />
                      <span>{campus.isActive ? "Active" : "Inactive"}</span>
                    </button>
                  </td>
                  <td className="py-3.5 pr-5 pl-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/campuses/${campus.id}/edit`}
                        className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        aria-label={`Edit ${campus.code}`}
                      >
                        <Pencil className="size-3.5" />
                      </Link>
                      <button
                        type="button"
                        disabled={busyId === campus.id}
                        onClick={() => handleDelete(campus)}
                        className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        aria-label={`Delete ${campus.code}`}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-xs text-zinc-400">
                    No campuses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
