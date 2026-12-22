"use client";

import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";

export default function AdminNotificationsPage() {
  const orders = useAppStore((state) => state.orders);
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Management</p>
      <h1 className="editorial mt-1 text-4xl">Notifications</h1>
      <div className="mt-6 border border-[#E5DFD7] bg-white divide-y divide-[#E5DFD7]">{orders.slice(0, 6).map((order) => <article key={order.id} className="p-5"><p className="text-sm">Order {order.reference} is {order.status.toLowerCase()}.</p><p className="mt-1 text-xs text-[#6B6560]">{new Date(order.createdAt).toLocaleDateString("en-PK")}</p></article>)}</div>
    </AdminShell>
  );
}
