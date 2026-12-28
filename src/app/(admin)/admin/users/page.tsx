import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { UsersTable } from "@/components/admin/UsersTable";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const currentUser = await requireAdminPage();
  if (currentUser.role !== "HQ_ADMIN") {
    redirect("/admin");
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: {
          sessions: true,
          accounts: true,
          posts: true,
        },
      },
    },
  });

  const serialized = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    emailVerified: u.emailVerified,
    image: u.image,
    role: u.role,
    sessionsCount: u._count.sessions,
    accountsCount: u._count.accounts,
    postsCount: u._count.posts,
    createdAt: u.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          Users &amp; Access
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          Inspect user accounts, active sessions, and manage role permissions.
        </p>
      </div>

      <UsersTable users={serialized} currentUserId={currentUser.id} />
    </div>
  );
}
