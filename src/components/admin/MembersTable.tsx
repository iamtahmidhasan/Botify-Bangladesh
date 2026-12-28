"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRightLeft, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  deleteMemberAction,
  transferMembersAction,
} from "@/app/(admin)/admin/members/actions";
import type { MemberStatus } from "../../../generated/prisma/enums";
import { cn } from "cn";

export interface MemberListItem {
  id: string;
  memberCode: string;
  fullName: string;
  email: string;
  phone: string;
  department: string | null;
  semester: string | null;
  rawInstitute: string | null;
  campusId: string | null;
  campusCode: string | null;
  status: MemberStatus;
  isDuplicate: boolean;
  createdAt: string;
}

export interface CampusOption {
  id: string;
  code: string;
  nameEn: string;
}

type TabFilter = "ALL" | "PENDING" | "CONTACTED" | "ADDED_TO_GROUP" | "OTHER";

const STATUS_DOT: Record<MemberStatus, string> = {
  PENDING: "bg-amber-400",
  CONTACTED: "bg-sky-500",
  ADDED_TO_GROUP: "bg-emerald-500",
  ARCHIVED: "bg-zinc-300",
};

const STATUS_LABEL: Record<MemberStatus, string> = {
  PENDING: "Pending",
  CONTACTED: "Contacted",
  ADDED_TO_GROUP: "Added to Group",
  ARCHIVED: "Archived",
};

function buildWhatsAppLink(phone: string): string {
  const clean = phone.replace(/\D/g, "");
  const intl = clean.startsWith("0") ? `88${clean}` : clean;
  return `https://wa.me/${intl}`;
}

export function MembersTable({
  initialMembers,
  campuses,
  isHqAdmin,
}: {
  initialMembers: MemberListItem[];
  campuses: CampusOption[];
  isHqAdmin: boolean;
}) {
  const router = useRouter();
  const [members, setMembers] = useState(initialMembers);
  const [tab, setTab] = useState<TabFilter>("ALL");
  const [campusFilter, setCampusFilter] = useState<string>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [transferTarget, setTransferTarget] = useState<string>(campuses[0]?.id ?? "OTHER");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      ALL: members.length,
      PENDING: members.filter((m) => m.status === "PENDING").length,
      CONTACTED: members.filter((m) => m.status === "CONTACTED").length,
      ADDED_TO_GROUP: members.filter((m) => m.status === "ADDED_TO_GROUP").length,
      OTHER: members.filter((m) => !m.campusId).length,
    };
  }, [members]);

  const TABS: { value: TabFilter; label: string }[] = [
    { value: "ALL", label: "All" },
    { value: "PENDING", label: "Pending" },
    { value: "CONTACTED", label: "Contacted" },
    { value: "ADDED_TO_GROUP", label: "Added to Group" },
    { value: "OTHER", label: "Other Leads" },
  ];

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (tab === "OTHER" && m.campusId !== null) return false;
      if (tab !== "ALL" && tab !== "OTHER" && m.status !== tab) return false;
      if (campusFilter === "OTHER" && m.campusId !== null) return false;
      if (campusFilter !== "ALL" && campusFilter !== "OTHER" && m.campusId !== campusFilter) {
        return false;
      }
      return true;
    });
  }, [members, tab, campusFilter]);

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((m) => selectedIds.includes(m.id));

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((m) => m.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleTransfer = async () => {
    if (selectedIds.length === 0) return;
    setBulkBusy(true);
    setNotice(null);
    try {
      const targetId = transferTarget === "OTHER" ? null : transferTarget;
      const res = await transferMembersAction(selectedIds, targetId);
      if (res.ok) {
        setNotice(`Transferred ${res.count} member(s) cleanly.`);
        setSelectedIds([]);
        router.refresh();
      } else {
        setNotice(res.error);
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleDelete = async (member: MemberListItem) => {
    if (!window.confirm(`Delete ${member.fullName} (${member.memberCode})?`)) return;
    setBusyId(member.id);
    try {
      const res = await deleteMemberAction(member.id);
      if (res.ok) {
        setMembers((prev) => prev.filter((m) => m.id !== member.id));
        setSelectedIds((prev) => prev.filter((id) => id !== member.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Status Tabs (single-line scrollable) + Campus Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-2">
        <div
          role="tablist"
          aria-label="Filter members"
          className="flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap"
        >
          {TABS.map((item) => {
            const isActive = tab === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTab(item.value)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
                    : "rounded-lg border-b-2 border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <span>{item.label}</span>
                <span
                  className={cn(
                    "text-[11px] tabular-nums",
                    isActive ? "text-zinc-700" : "text-zinc-400"
                  )}
                >
                  {counts[item.value]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isHqAdmin && (
            <Select
              value={campusFilter}
              onValueChange={(v) => {
                if (v) setCampusFilter(v);
              }}
            >
              <SelectTrigger aria-label="Filter by campus" className="h-8 min-w-[140px] bg-white text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Campuses</SelectItem>
                <SelectItem value="OTHER">Other / Unassigned</SelectItem>
                {campuses.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Link
            href="/admin/members/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Plus className="size-3.5" />
            <span>New Member</span>
          </Link>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-700">
          {notice}
        </div>
      )}

      {/* Zero-Typing Transfer Bar */}
      {isHqAdmin && selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5">
          <span className="text-xs font-medium text-zinc-700">
            {selectedIds.length} member(s) selected
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={transferTarget}
              onValueChange={(v) => {
                if (v) setTransferTarget(v);
              }}
            >
              <SelectTrigger className="h-8 min-w-[160px] bg-white text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OTHER">Other / Unassigned</SelectItem>
                {campuses.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.code} — {c.nameEn}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <button
              type="button"
              disabled={bulkBusy}
              onClick={handleTransfer}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
            >
              <ArrowRightLeft className="size-3.5" />
              <span>{bulkBusy ? "Transferring..." : "Transfer"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Cards (< md) */}
      <div className="space-y-3 md:hidden">
        {filtered.map((m) => (
          <div
            key={m.id}
            className={cn(
              "space-y-3 rounded-xl border border-zinc-200/80 bg-white p-4",
              m.isDuplicate && "bg-amber-50/40"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isHqAdmin && (
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(m.id)}
                    onChange={() => toggleSelectOne(m.id)}
                    aria-label={`Select ${m.fullName}`}
                    className="size-3.5 rounded border-zinc-300 accent-zinc-900"
                  />
                )}
                <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-medium text-zinc-800">
                  {m.memberCode}
                </span>
                {m.isDuplicate && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                    Duplicate
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/members/${m.id}/edit`}
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                  aria-label={`Edit ${m.fullName}`}
                >
                  <Pencil className="size-3.5" />
                </Link>
                {isHqAdmin && (
                  <button
                    type="button"
                    disabled={busyId === m.id}
                    onClick={() => handleDelete(m)}
                    className="cursor-pointer rounded-lg p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    aria-label={`Delete ${m.fullName}`}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-900">{m.fullName}</p>
              <p className="mt-0.5 text-xs break-all text-zinc-400">
                {m.email}
                {m.department ? ` · ${m.department}` : ""}
                {m.semester ? ` (${m.semester})` : ""}
              </p>
              <p className="mt-1 text-xs text-zinc-600">
                {m.campusCode ? (
                  <span className="font-medium text-zinc-800">{m.campusCode}</span>
                ) : (
                  <span className="text-zinc-500">
                    Other{m.rawInstitute ? `: ${m.rawInstitute}` : ""}
                  </span>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5">
              <a
                href={buildWhatsAppLink(m.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:border-emerald-300 hover:text-emerald-700"
              >
                <span>{m.phone}</span>
                <ExternalLink className="size-3" />
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600">
                <span className={cn("size-1.5 rounded-full", STATUS_DOT[m.status])} />
                <span>{STATUS_LABEL[m.status]}</span>
              </span>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-10 text-center text-xs text-zinc-400">
            No members found.
          </div>
        )}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="hidden overflow-hidden rounded-xl border border-zinc-200/80 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                {isHqAdmin && (
                  <th className="w-10 py-3 pr-2 pl-4">
                    <input
                      type="checkbox"
                      checked={allFilteredSelected}
                      onChange={toggleSelectAll}
                      aria-label="Select all visible members"
                      className="size-3.5 rounded border-zinc-300 accent-zinc-900"
                    />
                  </th>
                )}
                <th className="px-3 py-3 font-medium">Member ID</th>
                <th className="px-3 py-3 font-medium">Student</th>
                <th className="px-3 py-3 font-medium">Campus</th>
                <th className="px-3 py-3 font-medium">WhatsApp / Phone</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="py-3 pr-4 pl-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtered.map((m) => (
                <tr
                  key={m.id}
                  className={cn(
                    "hover:bg-zinc-50/60",
                    m.isDuplicate && "bg-amber-50/40"
                  )}
                >
                  {isHqAdmin && (
                    <td className="py-3.5 pr-2 pl-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(m.id)}
                        onChange={() => toggleSelectOne(m.id)}
                        aria-label={`Select ${m.fullName}`}
                        className="size-3.5 rounded border-zinc-300 accent-zinc-900"
                      />
                    </td>
                  )}
                  <td className="px-3 py-3.5">
                    <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-medium text-zinc-800">
                      {m.memberCode}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-900">{m.fullName}</span>
                      {m.isDuplicate && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                          Duplicate
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400">
                      {m.email}
                      {m.department ? ` · ${m.department}` : ""}
                      {m.semester ? ` (${m.semester})` : ""}
                    </p>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-zinc-600">
                    {m.campusCode ? (
                      <span className="font-medium text-zinc-800">{m.campusCode}</span>
                    ) : (
                      <span className="text-zinc-500">
                        Other{m.rawInstitute ? `: ${m.rawInstitute}` : ""}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    <a
                      href={buildWhatsAppLink(m.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                    >
                      <span>{m.phone}</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600">
                      <span className={cn("size-1.5 rounded-full", STATUS_DOT[m.status])} />
                      <span>{STATUS_LABEL[m.status]}</span>
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 pl-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/members/${m.id}/edit`}
                        className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                        aria-label={`Edit ${m.fullName}`}
                      >
                        <Pencil className="size-3.5" />
                      </Link>
                      {isHqAdmin && (
                        <button
                          type="button"
                          disabled={busyId === m.id}
                          onClick={() => handleDelete(m)}
                          className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          aria-label={`Delete ${m.fullName}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={isHqAdmin ? 7 : 6}
                    className="px-5 py-10 text-center text-xs text-zinc-400"
                  >
                    No members found.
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
