import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Botify Bangladesh",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)]">
      {children}
    </div>
  );
}
