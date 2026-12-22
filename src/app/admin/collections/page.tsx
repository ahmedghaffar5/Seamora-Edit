"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";

export default function AdminCollectionsPage() {
  const products = useAppStore((state) => state.products);
  const names = Array.from(new Set(products.map((product) => product.collection)));
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Catalog</p>
      <h1 className="editorial mt-1 text-4xl">Collections</h1>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{names.map((name) => <article key={name} className="border border-[#E5DFD7] bg-white p-5"><h2 className="editorial text-2xl">{name}</h2><p className="mt-2 text-sm text-[#6B6560]">{products.filter((product) => product.collection === name).length} products</p></article>)}</div>
    </AdminShell>
  );
}
