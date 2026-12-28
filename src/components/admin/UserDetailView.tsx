"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  revokeAllUserSessionsAction,
  revokeSessionAction,
  updateUserProfileAction,
} from "@/app/(admin)/admin/users/actions";
import type { UserRole } from "../../../generated/prisma/enums";
import { cn } from "cn";

export interface UserDetailSession {
  id: string;
  token: string;
  ipAddress: string | null;
  userAgent: string | null;
  expiresAt: string;
  createdAt: string;
}

export interface UserDetailAccount {
  id: string;
  accountId: string;
  providerId: string;
  scope: string | null;
  accessTokenExpiresAt: string | null;
  refreshTokenExpiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserDetailData {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  sessions: UserDetailSession[];
  accounts: UserDetailAccount[];
}

type TabKey = "profile" | "sessions" | "accounts";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "HQ_ADMIN", label: "HQ Admin (Super Admin)" },
  { value: "CAMPUS_COORDINATOR", label: "Campus Coordinator" },
  { value: "ASSISTANT_COORDINATOR", label: "Assistant Coordinator" },
  { value: "MEMBER", label: "Member (No Admin Access)" },
];

function toDateTimeLocal(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function UserDetailView({
  user,
  isSelf,
}: {
  user: UserDetailData;
  isSelf: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("profile");
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image ?? "");
  const [role, setRole] = useState<UserRole>(user.role);
  const [createdAt, setCreatedAt] = useState(toDateTimeLocal(user.createdAt));
  const [updatedAt, setUpdatedAt] = useState(toDateTimeLocal(user.updatedAt));
  const [sessions, setSessions] = useState(user.sessions);
  const [savingProfile, setSavingProfile] = useState(false);
  const [busySessionId, setBusySessionId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setNotice(null);
    try {
      const res = await updateUserProfileAction(user.id, {
        name,
        image,
        role,
        createdAt: createdAt ? new Date(createdAt).toISOString() : undefined,
        updatedAt: updatedAt ? new Date(updatedAt).toISOString() : undefined,
      });
      if (res.ok) {
        setNotice({ type: "ok", text: "User profile updated successfully." });
        router.refresh();
      } else {
        setNotice({ type: "err", text: res.error });
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handleRevokeSession = async (sessionId: string) => {
    setBusySessionId(sessionId);
    setNotice(null);
    try {
      const res = await revokeSessionAction(sessionId, user.id);
      if (res.ok) {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        setNotice({ type: "ok", text: "Session revoked." });
        router.refresh();
      } else {
        setNotice({ type: "err", text: res.error });
      }
    } finally {
      setBusySessionId(null);
    }
  };

  const handleRevokeAll = async () => {
    if (!window.confirm(`Revoke all ${sessions.length} session(s) for ${user.name}?`)) return;
    setBusySessionId("ALL");
    setNotice(null);
    try {
      const res = await revokeAllUserSessionsAction(user.id);
      if (res.ok) {
        setSessions([]);
        setNotice({ type: "ok", text: `Revoked ${res.count} session(s).` });
        router.refresh();
      } else {
        setNotice({ type: "err", text: res.error });
      }
    } finally {
      setBusySessionId(null);
    }
  };

  const TABS: { key: TabKey; label: string; count?: number }[] = [
    { key: "profile", label: "Profile" },
    { key: "sessions", label: "Sessions", count: sessions.length },
    { key: "accounts", label: "Accounts", count: user.accounts.length },
  ];

  return (
    <div className="space-y-6">
      {/* Clean Read-Only Summary Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/80 bg-white p-5">
        <div className="flex min-w-0 items-center gap-3.5">
          {user.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={user.image}
              alt={user.name}
              className="size-12 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-base font-semibold text-zinc-700">
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight text-zinc-900">
              {user.name}
              {isSelf && (
                <span className="ml-2 text-xs font-normal text-zinc-400">(You)</span>
              )}
            </h1>
            <p className="truncate text-xs text-zinc-500">{user.email}</p>
            <p className="mt-1 font-mono text-[11px] text-zinc-400">ID: {user.id}</p>
          </div>
        </div>

        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
          {ROLES.find((r) => r.value === user.role)?.label ?? user.role}
        </span>
      </div>

      {notice && (
        <div
          role="status"
          className={cn(
            "rounded-xl border px-4 py-2.5 text-xs",
            notice.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          {notice.text}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-zinc-100 pb-2">
        <div
          role="tablist"
          aria-label="User details sections"
          className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap"
        >
          {TABS.map((t) => {
            const isActive = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTab(t.key)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2 px-3 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "rounded-t-lg border-b-2 border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
                    : "rounded-lg border-b-2 border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <span>{t.label}</span>
                {t.count !== undefined && (
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      isActive ? "text-zinc-700" : "text-zinc-400"
                    )}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content: Profile (Editable) */}
      {tab === "profile" && (
        <form
          onSubmit={handleProfileSave}
          className="max-w-2xl space-y-5 rounded-xl border border-zinc-200/80 bg-white p-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-500">
                User ID
              </label>
              <Input
                type="text"
                disabled
                value={user.id}
                className="mt-1.5 h-9 bg-zinc-50 font-mono text-xs text-zinc-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500">
                Email (Read-only)
              </label>
              <Input
                type="email"
                disabled
                value={user.email}
                className="mt-1.5 h-9 bg-zinc-50 text-zinc-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="userName" className="block text-xs font-medium text-zinc-600">
                Name <span className="text-red-500">*</span>
              </label>
              <Input
                id="userName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-9 bg-white"
              />
            </div>

            <div>
              <label htmlFor="userRole" className="block text-xs font-medium text-zinc-600">
                Role
              </label>
              <Select
                value={role}
                disabled={isSelf || savingProfile}
                onValueChange={(v) => {
                  if (v) setRole(v as UserRole);
                }}
              >
                <SelectTrigger id="userRole" className="mt-1.5 h-9 w-full bg-white text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isSelf && (
                <p className="mt-1 text-[11px] text-zinc-400">
                  Super Admin cannot change their own role.
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="userImage" className="block text-xs font-medium text-zinc-600">
              Avatar URL
            </label>
            <Input
              id="userImage"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className="mt-1.5 h-9 bg-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="createdAt" className="block text-xs font-medium text-zinc-600">
                Created At
              </label>
              <Input
                id="createdAt"
                type="datetime-local"
                value={createdAt}
                onChange={(e) => setCreatedAt(e.target.value)}
                className="mt-1.5 h-9 bg-white"
              />
            </div>

            <div>
              <label htmlFor="updatedAt" className="block text-xs font-medium text-zinc-600">
                Updated At
              </label>
              <Input
                id="updatedAt"
                type="datetime-local"
                value={updatedAt}
                onChange={(e) => setUpdatedAt(e.target.value)}
                className="mt-1.5 h-9 bg-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-100 pt-4">
            <span className="text-xs text-zinc-400">
              Email Verified: {user.emailVerified ? "Yes" : "No"}
            </span>
            <button
              type="submit"
              disabled={savingProfile}
              className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingProfile ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      )}

      {/* Tab Content: Sessions */}
      {tab === "sessions" && (
        <div className="space-y-3">
          {sessions.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={busySessionId === "ALL"}
                onClick={handleRevokeAll}
                className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
              >
                {busySessionId === "ALL" ? "Revoking..." : "Revoke All Sessions"}
              </button>
            </div>
          )}

          <div className="space-y-3">
            {sessions.map((s) => {
              const expired = new Date(s.expiresAt) < new Date();
              return (
                <div
                  key={s.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-zinc-200/80 bg-white p-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium text-zinc-800">
                        {s.id}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          expired
                            ? "bg-zinc-100 text-zinc-500"
                            : "bg-emerald-50 text-emerald-700"
                        )}
                      >
                        {expired ? "Expired" : "Active"}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">
                      IP: {s.ipAddress || "—"} · Token:{" "}
                      <span className="font-mono">
                        {s.token.slice(0, 8)}…{s.token.slice(-4)}
                      </span>
                    </p>
                    {s.userAgent && (
                      <p className="line-clamp-1 text-[11px] text-zinc-400">
                        {s.userAgent}
                      </p>
                    )}
                    <p className="text-[11px] text-zinc-400">
                      Created: {new Date(s.createdAt).toLocaleString()} · Expires:{" "}
                      {new Date(s.expiresAt).toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={busySessionId === s.id}
                    onClick={() => handleRevokeSession(s.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 className="size-3.5" />
                    <span>Revoke</span>
                  </button>
                </div>
              );
            })}

            {sessions.length === 0 && (
              <div className="rounded-xl border border-zinc-200/80 bg-white px-5 py-10 text-center text-xs text-zinc-400">
                No sessions found for this user.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Content: Accounts */}
      {tab === "accounts" && (
        <div className="space-y-3">
          {user.accounts.map((a) => (
            <div
              key={a.id}
              className="space-y-2 rounded-xl border border-zinc-200/80 bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-zinc-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-800 uppercase">
                  {a.providerId}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  Account ID: {a.accountId}
                </span>
              </div>

              <div className="grid gap-2 pt-1 text-xs text-zinc-500 sm:grid-cols-2">
                <p>
                  Record ID: <span className="font-mono text-zinc-700">{a.id}</span>
                </p>
                <p>
                  Scope:{" "}
                  <span className="break-all text-zinc-700">{a.scope || "—"}</span>
                </p>
                <p>
                  Access Token Expires:{" "}
                  <span className="text-zinc-700">
                    {a.accessTokenExpiresAt
                      ? new Date(a.accessTokenExpiresAt).toLocaleString()
                      : "—"}
                  </span>
                </p>
                <p>
                  Created:{" "}
                  <span className="text-zinc-700">
                    {new Date(a.createdAt).toLocaleString()}
                  </span>
                </p>
              </div>
            </div>
          ))}

          {user.accounts.length === 0 && (
            <div className="rounded-xl border border-zinc-200/80 bg-white px-5 py-10 text-center text-xs text-zinc-400">
              No linked OAuth accounts found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
