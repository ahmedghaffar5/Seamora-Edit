"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";

export default function AdminCategoriesPage() {
  const products = useAppStore((state) => state.products);
  const categories = ["Eastern", "Western", "Fusion"] as const;
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Catalog</p>
      <h1 className="editorial mt-1 text-4xl">Categories</h1>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">{categories.map((category) => <article key={category} className="border border-[#E5DFD7] bg-white p-5"><h2 className="editorial text-2xl">{category}</h2><p className="mt-2 text-sm text-[#6B6560]">{products.filter((product) => product.category === category).length} products</p></article>)}</div>
    </AdminShell>
  );
}
