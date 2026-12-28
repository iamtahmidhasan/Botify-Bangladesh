import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { MemberEditor } from "@/components/admin/MemberEditor";

export const dynamic = "force-dynamic";

export default async function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireAdminPage();
  const isHqAdmin = user.role === "HQ_ADMIN";
  const { id } = await params;

  const member = await prisma.member.findUnique({ where: { id } });
  if (!member) {
    notFound();
  }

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

  const campuses = await prisma.campus.findMany({
    where: {
      isActive: true,
      ...(scopedCampusIds !== null ? { id: { in: scopedCampusIds } } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
    select: { id: true, code: true, nameEn: true },
  });

  return (
    <MemberEditor
      mode="edit"
      campuses={campuses}
      initialData={{
        id: member.id,
        memberCode: member.memberCode,
        fullName: member.fullName,
        email: member.email,
        phone: member.phone,
        campusId: member.campusId ?? "OTHER",
        rawInstitute: member.rawInstitute ?? "",
        department: member.department ?? "",
        semester: member.semester ?? "",
        status: member.status,
        notes: member.notes ?? "",
      }}
    />
  );
}
