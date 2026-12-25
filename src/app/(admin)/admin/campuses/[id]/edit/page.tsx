import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { CampusEditor } from "@/components/admin/CampusEditor";

export const dynamic = "force-dynamic";

export default async function EditCampusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const campus = await prisma.campus.findUnique({
    where: { id },
    include: {
      representatives: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!campus) {
    notFound();
  }

  return (
    <CampusEditor
      mode="edit"
      initialData={{
        id: campus.id,
        campus: {
          code: campus.code,
          nameBn: campus.nameBn,
          nameEn: campus.nameEn,
          district: campus.district ?? "",
          isActive: campus.isActive,
          monthlyGoal: campus.monthlyGoal,
          sortOrder: campus.sortOrder,
        },
        reps: campus.representatives.map((r) => ({
          id: r.id,
          role: r.role,
          name: r.name,
          nameBn: r.nameBn ?? "",
          phone: r.phone ?? "",
          email: r.email ?? "",
          isActing: r.isActing,
          isActive: r.isActive,
        })),
      }}
    />
  );
}
