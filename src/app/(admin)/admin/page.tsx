import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { cn } from "cn";

export const dynamic = "force-dynamic";

function formatActionLabel(action: string): string {
  switch (action) {
    case "MEMBER_STATUS_UPDATED":
      return "Updated member status";
    case "MEMBER_TRANSFERRED":
      return "Transferred member";
    case "MEMBER_BULK_MOVED":
      return "Bulk moved member";
    default:
      return action.replace(/_/g, " ").toLowerCase();
  }
}

export default async function AdminOverviewPage() {
  const user = await requireAdminPage();
  const isHqAdmin = user.role === "HQ_ADMIN";

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  let scopedCampusIds: string[] | null = null;
  if (!isHqAdmin) {
    const repRows = await prisma.campusRepresentative.findMany({
      where: {
        email: { equals: user.email, mode: "insensitive" },
        isActive: true,
      },
      select: { campusId: true },
    });
    scopedCampusIds = repRows.map((r) => r.campusId);
  }

  const memberWhere =
    scopedCampusIds !== null ? { campusId: { in: scopedCampusIds } } : undefined;

  const [
    totalMembers,
    pendingMembers,
    addedToGroupMembers,
    otherLeadsCount,
    publishedPosts,
    campuses,
    recentActivities,
    recentPosts,
  ] = await Promise.all([
    prisma.member.count({ where: memberWhere }),
    prisma.member.count({ where: { ...memberWhere, status: "PENDING" } }),
    prisma.member.count({ where: { ...memberWhere, status: "ADDED_TO_GROUP" } }),
    isHqAdmin ? prisma.member.count({ where: { campusId: null } }) : Promise.resolve(0),
    prisma.post.count({ where: { status: "PUBLISHED" } }),
    prisma.campus.findMany({
      where: {
        isActive: true,
        ...(scopedCampusIds !== null ? { id: { in: scopedCampusIds } } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
      select: {
        id: true,
        code: true,
        nameEn: true,
        monthlyGoal: true,
        members: {
          select: {
            status: true,
            addedToGroupAt: true,
          },
        },
      },
    }),
    prisma.activityLog.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: {
        actor: { select: { name: true } },
      },
    }),
    prisma.post.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        category: true,
        status: true,
      },
    }),
  ]);

  const stats = [
    { label: "Total Members", value: totalMembers },
    { label: "Pending", value: pendingMembers },
    { label: "Added to Group", value: addedToGroupMembers },
    ...(isHqAdmin
      ? [{ label: "Other Leads", value: otherLeadsCount }]
      : []),
    { label: "Published Posts", value: publishedPosts },
  ];

  const campusRows = campuses.map((c) => {
    const total = c.members.length;
    const pending = c.members.filter((m) => m.status === "PENDING").length;
    const added30d = c.members.filter(
      (m) =>
        m.status === "ADDED_TO_GROUP" &&
        (!m.addedToGroupAt || m.addedToGroupAt >= thirtyDaysAgo)
    ).length;
    const pct = Math.min(100, Math.round((added30d / Math.max(1, c.monthlyGoal)) * 100));
    return {
      id: c.id,
      code: c.code,
      nameEn: c.nameEn,
      monthlyGoal: c.monthlyGoal,
      total,
      pending,
      added30d,
      pct,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
            Dashboard
          </h1>
          <p className="mt-0.5 text-xs text-zinc-500">
            Live member pipeline, 30-day campus targets, and recent activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/members"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            <span>Members</span>
            <ArrowRight className="size-3.5" />
          </Link>
          <Link
            href="/admin/posts/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Plus className="size-3.5" />
            <span>New Post</span>
          </Link>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200/80 bg-zinc-50/40 p-4"
          >
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="mt-1.5 text-2xl font-semibold tabular-nums text-zinc-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* 30-Day Campus Target Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
            30-Day Campus Targets (Added to Group)
          </h2>
          <Link
            href="/admin/campuses"
            className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900"
          >
            <span>Manage campuses</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>

        {/* Mobile Cards (< md) */}
        <div className="space-y-2.5 md:hidden">
          {campusRows.map((row) => (
            <div
              key={row.id}
              className="space-y-2.5 rounded-xl border border-zinc-200/80 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800">
                    {row.code}
                  </span>
                  <p className="mt-1 truncate text-sm font-medium text-zinc-900">
                    {row.nameEn}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium tabular-nums text-zinc-700">
                  {row.added30d} / {row.monthlyGoal}
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    row.pct >= 100 ? "bg-emerald-500" : "bg-zinc-900"
                  )}
                  style={{ width: `${row.pct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Total: {row.total}</span>
                <span>Pending: {row.pending}</span>
              </div>
            </div>
          ))}

          {campusRows.length === 0 && (
            <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-8 text-center text-xs text-zinc-400">
              No active campuses yet.
            </div>
          )}
        </div>

        {/* Desktop Table (>= md) */}
        <div className="hidden overflow-hidden rounded-xl border border-zinc-200/80 bg-white md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                <th className="py-3 pr-3 pl-5 font-medium">Campus</th>
                <th className="px-3 py-3 font-medium">Total</th>
                <th className="px-3 py-3 font-medium">Pending</th>
                <th className="px-3 py-3 font-medium">30-Day Progress</th>
                <th className="py-3 pr-5 pl-3 text-right font-medium">Goal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {campusRows.map((row) => (
                <tr key={row.id} className="hover:bg-zinc-50/60">
                  <td className="py-3 pr-3 pl-5">
                    <span className="mr-2 inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800">
                      {row.code}
                    </span>
                    <span className="text-sm text-zinc-700">{row.nameEn}</span>
                  </td>
                  <td className="px-3 py-3 text-xs tabular-nums text-zinc-600">
                    {row.total}
                  </td>
                  <td className="px-3 py-3 text-xs tabular-nums text-zinc-500">
                    {row.pending}
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-1.5 w-32 overflow-hidden rounded-full bg-zinc-100">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            row.pct >= 100 ? "bg-emerald-500" : "bg-zinc-900"
                          )}
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="text-xs tabular-nums text-zinc-500">
                        {row.pct}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-5 pl-3 text-right text-xs font-medium tabular-nums text-zinc-700">
                    {row.added30d} / {row.monthlyGoal}
                  </td>
                </tr>
              ))}

              {campusRows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-xs text-zinc-400">
                    No active campuses yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity + Recent Posts */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
          <div className="border-b border-zinc-100 px-5 py-3.5">
            <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
              Recent Activity
            </h2>
          </div>

          <div className="divide-y divide-zinc-100">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between gap-3 px-5 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-zinc-900">
                    {formatActionLabel(act.action)}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {act.actor?.name ?? "System"} · {act.entityType}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] tabular-nums text-zinc-400">
                  {act.createdAt.toLocaleDateString()}
                </span>
              </div>
            ))}

            {recentActivities.length === 0 && (
              <p className="px-5 py-8 text-center text-xs text-zinc-400">
                No activity recorded yet.
              </p>
            )}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
          <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-3.5">
            <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
              Recent Posts
            </h2>
            <Link
              href="/admin/posts"
              className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900"
            >
              <span>All posts</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          <div className="divide-y divide-zinc-100">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}/edit`}
                className="flex items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-zinc-50/70"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {post.title}
                  </p>
                  <p className="text-[11px] text-zinc-400">{post.category}</p>
                </div>
                <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                  {post.status === "PUBLISHED"
                    ? "Published"
                    : post.status === "DRAFT"
                      ? "Draft"
                      : "Archived"}
                </span>
              </Link>
            ))}

            {recentPosts.length === 0 && (
              <p className="px-5 py-8 text-center text-xs text-zinc-400">
                No posts yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
