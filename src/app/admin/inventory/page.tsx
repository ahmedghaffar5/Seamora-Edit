"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";

export default function AdminInventoryPage() {
  const products = useAppStore((state) => state.products);
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Catalog</p>
      <h1 className="editorial mt-1 text-4xl">Inventory</h1>
      <section className="mt-6 border border-[#E5DFD7] bg-white overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm">
          <thead className="bg-[#FAF8F5] text-xs uppercase text-[#6B6560]"><tr><th className="p-4 text-left">Product</th><th className="p-4 text-left">Variant</th><th className="p-4 text-left">Stock</th><th className="p-4 text-left">State</th></tr></thead>
          <tbody>{products.flatMap((product) => product.variants.map((variant) => <tr key={variant.id} className="border-t border-[#E5DFD7]"><td className="p-4">{product.name}</td><td className="p-4">{variant.color} · {variant.size}</td><td className="p-4">{variant.inventory}</td><td className="p-4">{variant.inventory === 0 ? "Out of Stock" : variant.inventory <= 3 ? "Low Stock" : "Available"}</td></tr>))}</tbody>
        </table>
      </section>
    </AdminShell>
  );
}
