"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";

export default function AdminAnalyticsPage() {
  const orders = useAppStore((state) => state.orders);
  const revenue = orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0);
  const average = orders.length ? Math.round(revenue / orders.length) : 0;
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Insights</p>
      <h1 className="editorial mt-1 text-4xl">Analytics &amp; Reports</h1>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <article className="border border-[#E5DFD7] bg-white p-5"><p className="text-xs uppercase text-[#6B6560]">Revenue</p><p className="mt-3 text-2xl font-semibold">{formatPKR(revenue)}</p></article>
        <article className="border border-[#E5DFD7] bg-white p-5"><p className="text-xs uppercase text-[#6B6560]">Orders</p><p className="mt-3 text-2xl font-semibold">{orders.length}</p></article>
        <article className="border border-[#E5DFD7] bg-white p-5"><p className="text-xs uppercase text-[#6B6560]">Average Order</p><p className="mt-3 text-2xl font-semibold">{formatPKR(average)}</p></article>
      </div>
      <p className="mt-6 text-sm text-[#6B6560]">Values are derived from shared demonstration order records.</p>
    </AdminShell>
  );
}
