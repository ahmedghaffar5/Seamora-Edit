"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";

function AccountOrderContent() {
  const params = useParams<{ id: string }>();
  const order = useAppStore((state) => state.orders.find((item) => item.id === params.id));
  return <div><Header /><main className="page-shell container-pad py-12 min-h-[520px]"><Link href="/account" className="text-sm underline">Back to account</Link>{order ? <section className="mt-6 border border-[#E5DFD7] bg-white p-6"><p className="text-xs uppercase text-[#715740]">{order.reference}</p><h1 className="editorial mt-2 text-4xl">{order.status}</h1><p className="mt-4 text-sm">Grand total: <strong>{formatPKR(order.total)}</strong></p><div className="mt-6 border-t border-[#E5DFD7]">{order.items.map((item) => <div key={item.variantId} className="flex justify-between border-b border-[#E5DFD7] py-4 text-sm"><span>{item.name}<small className="block text-[#6B6560]">{item.size} × {item.quantity}</small></span><span>{formatPKR(item.unitPrice * item.quantity)}</span></div>)}</div></section> : <h1 className="editorial mt-6 text-4xl">Order not found</h1>}</main><Footer /></div>;
}

export default function AccountOrderPage() {
  return <Suspense fallback={<div className="page-shell container-pad py-12">Loading order…</div>}><AccountOrderContent /></Suspense>;
}
