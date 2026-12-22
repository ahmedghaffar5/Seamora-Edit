"use client";

import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";

const timeline = ["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

export default function TrackOrderPage() {
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState("");
  const orders = useAppStore((state) => state.orders);
  const order = submitted
    ? orders.find((item) => item.reference.toUpperCase() === submitted.toUpperCase())
    : undefined;

  return (
    <div>
      <Header />
      <main className="page-shell container-pad min-h-[520px] py-12">
        <h1 className="editorial text-[36px] sm:text-[48px]">Track Your Order</h1>
        <form
          className="mt-7 max-w-xl flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(reference);
          }}
        >
          <label className="sr-only" htmlFor="order-ref">Order reference</label>
          <input id="order-ref" className="field" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="For example: SE-1001" />
          <button type="submit" className="btn-primary">Track</button>
        </form>
        {submitted && !order && <p className="mt-6 status-error">No order was found for “{submitted}”.</p>}
        {order && (
          <section className="mt-8 border border-[#E5DFD7] bg-white p-6">
            <div className="flex flex-wrap justify-between gap-4 border-b border-[#E5DFD7] pb-5">
              <div><p className="text-xs uppercase text-[#715740]">{order.reference}</p><h2 className="editorial mt-1 text-2xl">{order.status}</h2></div>
              <p className="text-sm">{formatPKR(order.total)}</p>
            </div>
            <ol className="mt-6 grid sm:grid-cols-5 gap-2">
              {timeline.map((step, index) => {
                const current = timeline.indexOf(order.status);
                const reached = order.status !== "Cancelled" && index <= current;
                return (
                  <li key={step} className={reached ? "text-[#2E5E4E]" : "text-[#6B6560]"}>
                    <span className={`block h-1 ${reached ? "bg-[#2E5E4E]" : "bg-[#DFD6CA]"}`} />
                    <span className="mt-3 block text-xs uppercase">{step}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-8 grid sm:grid-cols-2 gap-5 text-sm">
              <div><p className="label">Delivery</p><p>{order.address.name}<br />{order.address.line1}<br />{order.address.city}, {order.address.province} {order.address.postalCode}</p></div>
              <div><p className="label">Order items</p>{order.items.map((item) => <p key={item.variantId}>{item.name} · {item.size} × {item.quantity}</p>)}</div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
