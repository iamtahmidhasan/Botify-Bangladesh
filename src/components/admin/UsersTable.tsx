"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { UserRole } from "../../../generated/prisma/enums";
import { cn } from "cn";

export interface UserListItem {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  role: UserRole;
  sessionsCount: number;
  accountsCount: number;
  postsCount: number;
  createdAt: string;
}

const ROLE_LABEL: Record<UserRole, string> = {
  HQ_ADMIN: "HQ Admin",
  CAMPUS_COORDINATOR: "Coordinator",
  ASSISTANT_COORDINATOR: "Assistant",
  MEMBER: "Member",
};

const ROLE_DOT: Record<UserRole, string> = {
  HQ_ADMIN: "bg-zinc-900",
  CAMPUS_COORDINATOR: "bg-blue-500",
  ASSISTANT_COORDINATOR: "bg-sky-400",
  MEMBER: "bg-zinc-300",
};

export function UsersTable({
  users,
  currentUserId,
}: {
  users: UserListItem[];
  currentUserId: string;
}) {
  const [roleFilter, setRoleFilter] = useState<UserRole | "ALL">("ALL");

  const counts = useMemo(() => {
    return {
      ALL: users.length,
      HQ_ADMIN: users.filter((u) => u.role === "HQ_ADMIN").length,
      CAMPUS_COORDINATOR: users.filter((u) => u.role === "CAMPUS_COORDINATOR").length,
      ASSISTANT_COORDINATOR: users.filter((u) => u.role === "ASSISTANT_COORDINATOR").length,
      MEMBER: users.filter((u) => u.role === "MEMBER").length,
    };
  }, [users]);

  const TABS: { value: UserRole | "ALL"; label: string }[] = [
    { value: "ALL", label: "All" },
    { value: "HQ_ADMIN", label: "HQ Admin" },
    { value: "CAMPUS_COORDINATOR", label: "Coordinator" },
    { value: "ASSISTANT_COORDINATOR", label: "Assistant" },
    { value: "MEMBER", label: "Member" },
  ];

  const filtered = useMemo(() => {
    if (roleFilter === "ALL") return users;
    return users.filter((u) => u.role === roleFilter);
  }, [users, roleFilter]);

  return (
    <div className="space-y-4">
      {/* Role Tabs (single-line scrollable) */}
      <div className="border-b border-zinc-100 pb-2">
        <div
          role="tablist"
          aria-label="Filter users by role"
          className="flex min-w-0 flex-1 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap"
        >
          {TABS.map((tab) => {
            const isActive = roleFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setRoleFilter(tab.value)}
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
      </div>

      {/* Mobile Cards (< md) */}
      <div className="space-y-3 md:hidden">
        {filtered.map((u) => (
          <Link
            key={u.id}
            href={`/admin/users/${u.id}`}
            className="block space-y-3 rounded-xl border border-zinc-200/80 bg-white p-4 transition-colors hover:border-zinc-300"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                {u.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={u.image}
                    alt={u.name}
                    className="size-8 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700">
                    {u.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {u.name}
                    {u.id === currentUserId && (
                      <span className="ml-1.5 text-[11px] text-zinc-400">(You)</span>
                    )}
                  </p>
                  <p className="truncate text-xs text-zinc-400">{u.email}</p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] text-zinc-600">
                <span className={cn("size-1.5 rounded-full", ROLE_DOT[u.role])} />
                <span>{ROLE_LABEL[u.role]}</span>
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs text-zinc-500">
              <span>
                Sessions: {u.sessionsCount} · Accounts: {u.accountsCount}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-zinc-900">
                Details <ArrowRight className="size-3" />
              </span>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-10 text-center text-xs text-zinc-400">
            No users found.
          </div>
        )}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="hidden overflow-hidden rounded-xl border border-zinc-200/80 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                <th className="py-3 pr-3 pl-5 font-medium">User</th>
                <th className="px-3 py-3 font-medium">Verified</th>
                <th className="px-3 py-3 font-medium">Role</th>
                <th className="px-3 py-3 font-medium">Sessions</th>
                <th className="px-3 py-3 font-medium">Accounts</th>
                <th className="px-3 py-3 font-medium">Joined</th>
                <th className="py-3 pr-5 pl-3 text-right font-medium">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-50/60">
                  <td className="py-3.5 pr-3 pl-5">
                    <div className="flex items-center gap-2.5">
                      {u.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={u.image}
                          alt={u.name}
                          className="size-8 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700">
                          {u.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <Link
                          href={`/admin/users/${u.id}`}
                          className="font-medium text-zinc-900 hover:underline"
                        >
                          {u.name}
                        </Link>
                        {u.id === currentUserId && (
                          <span className="ml-1.5 text-[11px] text-zinc-400">(You)</span>
                        )}
                        <p className="text-xs text-zinc-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-xs">
                    {u.emailVerified ? (
                      <span className="text-emerald-600">Verified</span>
                    ) : (
                      <span className="text-zinc-400">Unverified</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs text-zinc-600">
                      <span className={cn("size-1.5 rounded-full", ROLE_DOT[u.role])} />
                      <span>{ROLE_LABEL[u.role]}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-xs tabular-nums text-zinc-600">
                    {u.sessionsCount}
                  </td>
                  <td className="px-3 py-3.5 text-xs tabular-nums text-zinc-600">
                    {u.accountsCount}
                  </td>
                  <td className="px-3 py-3.5 text-xs tabular-nums text-zinc-400">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 pr-5 pl-3 text-right">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      <span>View</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-xs text-zinc-400">
                    No users found.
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
