// app/(app)/profile/page.tsx
import type { Metadata } from "next";
import { requireUser } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Profil - Pencatatan Pengeluaran",
  description: "Profil Pengguna",
};

export default async function ProfilePage() {
  const user = await requireUser();

  return (
    <main className="min-h-screen container-px py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
        Profil
      </h1>
      <section className="mt-4 max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <p className="text-lg font-semibold text-gray-900 dark:text-slate-100">
          {user.name || "Tanpa nama"}
        </p>
        <p className="mt-1 text-sm text-gray-600 dark:text-slate-300">
          {user.email}
        </p>
      </section>
    </main>
  );
}
