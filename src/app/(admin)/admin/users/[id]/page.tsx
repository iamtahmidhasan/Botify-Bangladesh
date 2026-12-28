import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { UserDetailView } from "@/components/admin/UserDetailView";

export const dynamic = "force-dynamic";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const currentUser = await requireAdminPage();
  if (currentUser.role !== "HQ_ADMIN") {
    redirect("/admin");
  }

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      sessions: {
        orderBy: { createdAt: "desc" },
      },
      accounts: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    notFound();
  }

  return (
    <UserDetailView
      isSelf={user.id === currentUser.id}
      user={{
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerified: user.emailVerified,
        image: user.image,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
        sessions: user.sessions.map((s) => ({
          id: s.id,
          token: s.token,
          ipAddress: s.ipAddress,
          userAgent: s.userAgent,
          expiresAt: s.expiresAt.toISOString(),
          createdAt: s.createdAt.toISOString(),
        })),
        accounts: user.accounts.map((a) => ({
          id: a.id,
          accountId: a.accountId,
          providerId: a.providerId,
          scope: a.scope,
          accessTokenExpiresAt: a.accessTokenExpiresAt
            ? a.accessTokenExpiresAt.toISOString()
            : null,
          refreshTokenExpiresAt: a.refreshTokenExpiresAt
            ? a.refreshTokenExpiresAt.toISOString()
            : null,
          createdAt: a.createdAt.toISOString(),
          updatedAt: a.updatedAt.toISOString(),
        })),
      }}
    />
  );
}
