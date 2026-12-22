"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";

export default function AdminOrdersPage() {
  const orders = useAppStore((state) => state.orders);
  const [query, setQuery] = useState("");
  const filtered = orders.filter((order) => `${order.reference} ${order.customerName} ${order.email}`.toLowerCase().includes(query.toLowerCase()));
  return <AdminShell><div><p className="text-xs uppercase text-[#715740]">Sales</p><h1 className="editorial mt-1 text-4xl">Orders</h1></div><label className="sr-only" htmlFor="order-search">Search orders</label><input id="order-search" className="field mt-6 max-w-sm" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reference or customer" /><section className="mt-5 border border-[#E5DFD7] bg-white overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead className="bg-[#FAF8F5] text-xs uppercase text-[#6B6560]"><tr><th className="p-4 text-left">Order</th><th className="p-4 text-left">Customer</th><th className="p-4 text-left">Payment</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Total</th></tr></thead><tbody>{filtered.map((order) => <tr key={order.id} className="border-t border-[#E5DFD7]"><td className="p-4"><Link href={`/admin/orders/${order.id}`} className="underline">{order.reference}</Link></td><td className="p-4">{order.customerName}</td><td className="p-4">{order.paymentStatus}</td><td className="p-4">{order.status}</td><td className="p-4">{formatPKR(order.total)}</td></tr>)}</tbody></table></section></AdminShell>;
}
