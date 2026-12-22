"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import Image from "next/image";
import { isDataImage } from "@/lib/product-images";

function ConfirmationContent() {
  const params = useParams<{ id: string }>();
  const order = useAppStore((state) => state.orders.find((item) => item.id === params.id));
  return <div><Header /><main className="page-shell container-pad py-16 min-h-[520px]"><div className="max-w-2xl mx-auto border border-[#E5DFD7] bg-white p-8 sm:p-12 text-center"><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Order Confirmed</p><h1 className="editorial mt-3 text-[36px] sm:text-[48px]">Thank you, {order?.customerName ?? "for your order"}.</h1><p className="mt-4 text-sm text-[#6B6560]">Your demonstration order has been created.</p>{order && <><div className="mt-8 border-y border-[#E5DFD7] py-5 flex items-center justify-between"><span className="text-sm">Order reference</span><strong>{order.reference}</strong></div><div className="mt-5 space-y-3 text-left">{order.items.map((item) => <div key={item.variantId} className="flex items-center gap-3 border-b border-[#E5DFD7] pb-3"><div className="relative h-16 w-12 shrink-0 bg-[#DFD6CA]"><Image src={item.image} alt={item.name} fill unoptimized={isDataImage(item.image)} sizes="48px" className="object-cover object-top" /></div><span className="text-sm">{item.name}<small className="block text-[#6B6560]">{item.size} × {item.quantity}</small></span></div>)}</div><p className="mt-5 text-sm">Grand total <strong>{formatPKR(order.total)}</strong></p></>}<div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/track-order" className="btn-primary">Track Order</Link><Link href="/collections" className="btn-secondary">Continue Shopping</Link></div></div></main><Footer /></div>;
}

export default function ConfirmationPage() {
  return <Suspense fallback={<div className="page-shell container-pad py-12">Loading confirmation…</div>}><ConfirmationContent /></Suspense>;
}
