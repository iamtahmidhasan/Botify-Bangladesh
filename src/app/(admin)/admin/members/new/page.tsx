import prisma from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { MemberEditor } from "@/components/admin/MemberEditor";

export const dynamic = "force-dynamic";

export default async function NewMemberPage() {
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

  const campuses = await prisma.campus.findMany({
    where: {
      isActive: true,
      ...(scopedCampusIds !== null ? { id: { in: scopedCampusIds } } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
    select: { id: true, code: true, nameEn: true },
  });

  return <MemberEditor campuses={campuses} />;
}
