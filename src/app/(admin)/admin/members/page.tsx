import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { MembersTable } from "@/components/admin/MembersTable";

export const dynamic = "force-dynamic";

export default async function AdminMembersPage() {
  const user = await requireAdminPage();
  const isHqAdmin = user.role === "HQ_ADMIN";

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

  const [members, campuses] = await Promise.all([
    prisma.member.findMany({
      where:
        scopedCampusIds !== null
          ? { campusId: { in: scopedCampusIds } }
          : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        campus: { select: { code: true } },
      },
    }),
    prisma.campus.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
      select: { id: true, code: true, nameEn: true },
    }),
  ]);

  const serialized = members.map((m) => ({
    id: m.id,
    memberCode: m.memberCode,
    fullName: m.fullName,
    email: m.email,
    phone: m.phone,
    department: m.department,
    semester: m.semester,
    rawInstitute: m.rawInstitute,
    campusId: m.campusId,
    campusCode: m.campus?.code ?? null,
    status: m.status,
    isDuplicate: m.isDuplicate,
    createdAt: m.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          Members &amp; Leads
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          {isHqAdmin
            ? "Track registrations, update group status, and transfer members across campuses."
            : "View your campus registrations and update WhatsApp contact status."}
        </p>
      </div>

      <MembersTable
        initialMembers={serialized}
        campuses={campuses}
        isHqAdmin={isHqAdmin}
      />
    </div>
  );
}
