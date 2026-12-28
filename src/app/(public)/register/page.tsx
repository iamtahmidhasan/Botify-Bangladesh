import prisma from "@/lib/prisma";
import {
  JoinRegistrationForm,
  type JoinCampusOption,
} from "@/components/home/JoinRegistrationForm";

export const dynamic = "force-dynamic";

async function getCampuses(): Promise<JoinCampusOption[]> {
  try {
    return await prisma.campus.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
      select: {
        id: true,
        code: true,
        nameEn: true,
        nameBn: true,
      },
    });
  } catch {
    return [];
  }
}

export default async function RegisterPage() {
  const campuses = await getCampuses();

  return (
    <section className="botify-section field-cool">
      <div className="wrap max-w-[720px]">
        <div className="mb-8">
          <p className="font-display mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--muted-ink)] uppercase">
            Botify Bangladesh · Official Registration
          </p>
          <h1 className="sec-heading">
            বটিফাই বাংলাদেশে<span className="block text-[var(--cobalt)]">রেজিস্ট্রেশন করুন</span>
          </h1>
          <div className="seg-bar" aria-hidden="true">
            <i className="s1" />
            <i className="s2" />
            <i className="s3" />
            <i className="s4" />
          </div>
          <p className="bn mt-4 text-base text-[var(--muted-ink)]">
            সাধারণ সদস্যপদ সম্পূর্ণ বিনামূল্যে এবং ১০০% অরাজনৈতিক। যেকোনো পলিটেকনিকের
            যেকোনো ডিপার্টমেন্ট ও সেমিস্টারের শিক্ষার্থীরা নিবন্ধন করতে পারবেন।
          </p>
        </div>

        <JoinRegistrationForm campuses={campuses} />
      </div>
    </section>
  );
}
