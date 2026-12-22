"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import type { Order } from "@/types";
import Image from "next/image";
import { isDataImage } from "@/lib/product-images";

function AdminOrderDetailContent() {
  const params = useParams<{ id: string }>();
  const { orders, updateOrderStatus } = useAppStore();
  const order = orders.find((item) => item.id === params.id);
  const [status, setStatus] = useState<Order["status"]>(order?.status ?? "Placed");
  if (!order) return <AdminShell><p>Order not found.</p></AdminShell>;
  return <AdminShell><div className="flex items-center justify-between"><div><p className="text-xs uppercase text-[#715740]">Sales / Order</p><h1 className="editorial mt-1 text-4xl">{order.reference}</h1></div><Link href="/admin/orders" className="btn-secondary">Back</Link></div><div className="mt-7 grid lg:grid-cols-[1fr_340px] gap-6"><section className="border border-[#E5DFD7] bg-white p-6"><h2 className="editorial text-2xl">Items</h2><div className="mt-4 border-t border-[#E5DFD7]">{order.items.map((item) => <div key={item.variantId} className="flex items-center gap-3 border-b border-[#E5DFD7] py-4 text-sm"><div className="relative h-16 w-12 shrink-0 bg-[#DFD6CA]"><Image src={item.image} alt={item.name} fill unoptimized={isDataImage(item.image)} sizes="48px" className="object-cover object-top" /></div><span className="flex-1">{item.name}<small className="block text-[#6B6560]">{item.color} · {item.size} × {item.quantity}</small></span><span>{formatPKR(item.unitPrice * item.quantity)}</span></div>)}</div><dl className="mt-6 space-y-3 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(order.subtotal)}</dd></div><div className="flex justify-between"><dt>Discount</dt><dd>{formatPKR(order.discount)}</dd></div><div className="flex justify-between"><dt>Shipping</dt><dd>{formatPKR(order.shipping)}</dd></div><div className="flex justify-between border-t border-[#E5DFD7] pt-4 font-semibold"><dt>Total</dt><dd>{formatPKR(order.total)}</dd></div></dl></section><aside className="border border-[#E5DFD7] bg-white p-6 h-fit"><label><span className="label">Fulfillment status</span><select aria-label="Fulfillment status" className="field" value={status} onChange={(event) => setStatus(event.target.value as Order["status"])}>{["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"].map((item) => <option key={item}>{item}</option>)}</select></label><button type="button" className="btn-primary mt-4 w-full" onClick={() => updateOrderStatus(order.id, status)}>Update Status</button><p className="mt-6 text-sm text-[#6B6560]">Customer: {order.customerName}<br />Email: {order.email}<br />Address: {order.address.line1}, {order.address.city}</p></aside></div></AdminShell>;
}

export default function AdminOrderDetailPage() {
  return <Suspense fallback={<div className="admin-ui p-8">Loading order…</div>}><AdminOrderDetailContent /></Suspense>;
}
