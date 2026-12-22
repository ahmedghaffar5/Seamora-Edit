"use client";

import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";

export default function AdminDashboardPage() {
  const { products, orders } = useAppStore();
  const revenue = orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((product) => product.status === "published").reduce((sum, product) => sum + product.variants.filter((variant) => variant.inventory <= 3).length, 0);
  return (
    <AdminShell>
      <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Overview</p><h1 className="editorial mt-1 text-4xl">Executive Dashboard</h1></div><Link href="/admin/products/new" className="btn-primary">Add Product</Link></div>
      <div className="mt-7 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[["Revenue", formatPKR(revenue)], ["Total Orders", String(orders.length)], ["Published Products", String(products.filter((product) => product.status === "published").length)], ["Low Stock Variants", String(lowStock)]].map(([label, value]) => <article key={label} className="border border-[#E5DFD7] bg-white p-5"><p className="text-xs uppercase text-[#6B6560]">{label}</p><p className="mt-3 font-semibold text-2xl tabular-nums">{value}</p></article>)}
      </div>
      <section className="mt-6 border border-[#E5DFD7] bg-white"><div className="flex items-center justify-between border-b border-[#E5DFD7] p-5"><h2 className="editorial text-2xl">Recent Orders</h2><Link href="/admin/orders" className="text-xs uppercase underline">View All</Link></div><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-sm"><thead className="bg-[#FAF8F5] text-xs uppercase text-[#6B6560]"><tr><th className="p-4 text-left">Order</th><th className="p-4 text-left">Customer</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Total</th></tr></thead><tbody>{orders.slice(0, 8).map((order) => <tr key={order.id} className="border-t border-[#E5DFD7]"><td className="p-4"><Link href={`/admin/orders/${order.id}`} className="underline">{order.reference}</Link></td><td className="p-4">{order.customerName}</td><td className="p-4">{order.status}</td><td className="p-4 tabular-nums">{formatPKR(order.total)}</td></tr>)}</tbody></table></div></section>
    </AdminShell>
  );
}
