import Link from "next/link";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { SignOutButton } from "@/components/admin/SignOutButton";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const currentUser = await requireAdminPage();

  const dbUser = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: {
      id: true,
      name: true,
      email: true,
      emailVerified: true,
      image: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  const user = dbUser ?? {
    ...currentUser,
    emailVerified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          Profile
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          Your Botify Bangladesh admin account information.
        </p>
      </div>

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
              {user.name.trim().charAt(0).toUpperCase() || "U"}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-zinc-900">
              {user.name}
            </p>
            <p className="truncate text-xs text-zinc-500">{user.email}</p>
          </div>
        </div>

        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
          {user.role}
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white">
        <dl className="divide-y divide-zinc-100 text-sm">
          {[
            { label: "User ID", value: user.id, mono: true },
            { label: "Email", value: user.email },
            { label: "Email Verified", value: user.emailVerified ? "Yes" : "No" },
            { label: "Role", value: user.role, mono: true },
            { label: "Joined", value: user.createdAt.toLocaleString() },
          ].map((row) => (
            <div
              key={row.label}
              className="grid gap-1 px-5 py-3.5 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-4"
            >
              <dt className="text-xs font-medium text-zinc-400">{row.label}</dt>
              <dd className={row.mono ? "font-mono text-xs break-all text-zinc-900" : "break-all text-zinc-900"}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {user.role === "HQ_ADMIN" && (
          <Link
            href={`/admin/users/${user.id}`}
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            Inspect Sessions &amp; Accounts →
          </Link>
        )}
        <SignOutButton />
      </div>
    </div>
  );
}
