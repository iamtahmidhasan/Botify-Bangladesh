"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import type { AdminUser } from "@/lib/admin-auth";
import { cn } from "cn";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: string;
  disabled?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/posts", label: "Posts", icon: FileText },
  { href: "/admin/campuses", label: "Campuses", icon: Building2 },
  { href: "/admin/members", label: "Members", icon: Users },
  { href: "/admin/users", label: "Users", icon: ShieldCheck },
];

const ROLE_LABELS: Record<AdminUser["role"], string> = {
  HQ_ADMIN: "HQ Admin",
  CAMPUS_COORDINATOR: "Coordinator",
  ASSISTANT_COORDINATOR: "Assistant",
  MEMBER: "Member",
};

const ROUTE_HIERARCHY: {
  pattern: RegExp;
  backTo: string;
  label: string;
}[] = [
  { pattern: /^\/admin\/posts\/.+/, backTo: "/admin/posts", label: "Back to posts" },
  { pattern: /^\/admin\/posts$/, backTo: "/admin", label: "Back to admin" },
  { pattern: /^\/admin\/campuses\/.+/, backTo: "/admin/campuses", label: "Back to campuses" },
  { pattern: /^\/admin\/campuses$/, backTo: "/admin", label: "Back to admin" },
  { pattern: /^\/admin\/members\/.+/, backTo: "/admin/members", label: "Back to members" },
  { pattern: /^\/admin\/members$/, backTo: "/admin", label: "Back to admin" },
  { pattern: /^\/admin\/users\/.+/, backTo: "/admin/users", label: "Back to users" },
  { pattern: /^\/admin\/users$/, backTo: "/admin", label: "Back to admin" },
  { pattern: /^\/admin\/profile$/, backTo: "/admin", label: "Back to admin" },
  { pattern: /^\/admin$/, backTo: "/", label: "Back to home" },
];

function getBackTarget(pathname: string) {
  return (
    ROUTE_HIERARCHY.find((entry) => entry.pattern.test(pathname)) ?? {
      backTo: "/admin",
      label: "Back to admin",
    }
  );
}

function SidebarContent({
  user,
  pathname,
  onNavigate,
}: {
  user: AdminUser;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col py-5 pr-4 pl-2">
      {/* Brand */}
      <div className="px-2.5 pb-5">
        <p className="text-sm font-semibold tracking-tight text-zinc-900">
          Botify Bangladesh
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-400">Admin Console</p>
      </div>

      {/* Minimal Navigation */}
      <nav className="flex-1 space-y-1" aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          if (item.disabled) {
            return (
              <div
                key={item.href}
                className="flex cursor-not-allowed items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-[13px] text-zinc-300"
              >
                <Icon className="size-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto text-[10px] text-zinc-300">{item.badge}</span>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 text-[13px] transition-colors",
                isActive
                  ? "rounded-r-lg border-l-[3px] border-zinc-900 bg-zinc-100/70 font-semibold text-zinc-950"
                  : "rounded-lg border-l-[3px] border-transparent text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
              )}
            >
              <Icon className="size-3.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Minimal Footer */}
      <div className="space-y-1 pt-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-[13px] text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
        >
          <ExternalLink className="size-3.5 shrink-0" strokeWidth={1.75} />
          <span>Public Site</span>
        </Link>

        <Link
          href="/admin/profile"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2.5 px-2.5 py-2 transition-colors",
            pathname === "/admin/profile"
              ? "rounded-r-lg border-l-[3px] border-zinc-900 bg-zinc-100/70"
              : "rounded-lg border-l-[3px] border-transparent hover:bg-zinc-50"
          )}
        >
          {user.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={user.image}
              alt={user.name}
              className="size-7 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-200/80 text-xs font-semibold text-zinc-700">
              {user.name.trim().charAt(0).toUpperCase() || "U"}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-zinc-800">{user.name}</p>
            <p className="truncate text-[11px] text-zinc-400">
              {ROLE_LABELS[user.role]}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function AdminShell({
  user,
  children,
}: {
  user: AdminUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const backTarget = getBackTarget(pathname);

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      {/* Centered max-width container */}
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl px-4 sm:px-6">
        {/* Desktop Sidebar (no right border) */}
        <aside className="hidden w-52 shrink-0 lg:block">
          <div className="sticky top-0 h-dvh">
            <SidebarContent user={user} pathname={pathname} />
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-zinc-950/20 backdrop-blur-[1px]"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative z-10 w-60 max-w-[80vw] bg-white px-2 shadow-lg">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="absolute top-4 right-3 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="size-4" />
              </button>
              <SidebarContent
                user={user}
                pathname={pathname}
                onNavigate={() => setMobileOpen(false)}
              />
            </aside>
          </div>
        )}

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Top Bar (Hierarchy Back on Left, Hamburger on Right) */}
          <header className="sticky top-0 z-30 flex h-12 items-center justify-between border-b border-zinc-100 bg-white/95 backdrop-blur-xs lg:hidden">
            <Link
              href={backTarget.backTo}
              aria-label={backTarget.label}
              className="inline-flex items-center justify-center rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <ArrowLeft className="size-4" />
            </Link>
            <span className="text-xs font-semibold text-zinc-900">Botify Admin</span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <Menu className="size-5" />
            </button>
          </header>

          <main className="w-full flex-1 py-6 pb-20 lg:py-8 lg:pb-8 lg:pl-8">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation (< lg) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-zinc-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xs lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 border-t-2 py-2.5 text-[11px] transition-colors",
                  isActive
                    ? "border-zinc-900 font-semibold text-zinc-950"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                )}
              >
                <Icon className="size-4 shrink-0" strokeWidth={isActive ? 2 : 1.75} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
