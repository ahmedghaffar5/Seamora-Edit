"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Image from "next/image";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import type { Address, Order, OrderItem } from "@/types";
import { isDataImage } from "@/lib/product-images";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, products, createOrder, currentUser, orders } = useAppStore();
  const [submitting, setSubmitting] = useState(false);
  const submissionRef = useRef(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: currentUser?.name ?? "", email: currentUser?.email ?? "", phone: "", line1: "", city: "", province: "", postalCode: "", delivery: "Standard", payment: "Cash on Delivery", coupon: "" });

  const lines = cart.map((item) => {
    const product = products.find((p) => p.id === item.productId)!;
    const variant = product.variants.find((v) => v.id === item.variantId)!;
    return { item, product, variant };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.item.quantity, 0);
  const discount = form.coupon.trim().toUpperCase() === "SEAMORA10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = form.delivery === "Express" ? 650 : 350;
  const total = subtotal - discount + shipping;

  function update(field: keyof typeof form, value: string) { setForm((state) => ({ ...state, [field]: value })); setErrors((state) => ({ ...state, [field]: "" })); }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting || submissionRef.current) return;
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s-]{8,}$/.test(form.phone)) nextErrors.phone = "Enter a valid phone number.";
    if (!form.line1.trim()) nextErrors.line1 = "Enter your shipping address.";
    if (!form.city.trim()) nextErrors.city = "Enter your city.";
    if (!form.province.trim()) nextErrors.province = "Enter your province.";
    if (!form.postalCode.trim()) nextErrors.postalCode = "Enter a postal code.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (!cart.length) { router.push("/bag"); return; }

    submissionRef.current = true;
    setSubmitting(true);
    const sequence = 1001 + orders.length;
    const id = `order-${sequence}`;
    const address: Address = { id: `addr-${sequence}`, name: form.name, phone: form.phone, line1: form.line1, city: form.city, province: form.province, postalCode: form.postalCode };
    const items: OrderItem[] = lines.map(({ item, product, variant }) => ({
      productId: product.id, variantId: variant.id, name: product.name, sku: variant.sku,
      color: variant.color, size: variant.size, image: product.images[0].src,
      unitPrice: product.price, quantity: item.quantity
    }));
    const order: Order = {
      id, reference: `SE-${sequence}`,
      customerId: currentUser?.id ?? "guest", customerName: form.name, email: form.email,
      items, subtotal, discount, shipping, total,
      status: "Placed", paymentStatus: "Simulated",
      paymentMethod: form.payment === "Simulated Card" ? "Simulated Card" : "Cash on Delivery",
      address, createdAt: new Date().toISOString()
    };
    createOrder(order);
    router.push(`/order-confirmation/${order.id}`);
  }

  return <div><Header /><main className="page-shell container-pad py-10"><h1 className="editorial border-b border-[#E5DFD7] pb-6 text-[36px] sm:text-[48px]">Checkout</h1>{cart.length === 0 ? <div className="mt-8 border border-[#E5DFD7] bg-white p-10 text-center"><p>Your bag is empty.</p><button type="button" className="btn-primary mt-5" onClick={() => router.push("/collections")}>Continue Shopping</button></div> : <form onSubmit={submit} noValidate className="mt-8 grid lg:grid-cols-[1fr_380px] gap-8"><div className="space-y-8"><fieldset><legend className="editorial text-2xl">Contact</legend><div className="mt-5 grid sm:grid-cols-2 gap-4">{([
      ["name", "Full name"], ["email", "Email"], ["phone", "Phone"]
    ] as [keyof typeof form, string][]).map(([field, label]) => <label key={field} className={field === "email" ? "sm:col-span-1" : ""}><span className="label">{label}</span><input className="field" type={field === "email" ? "email" : "text"} value={form[field]} onChange={(event) => update(field, event.target.value)} aria-invalid={!!errors[field]} />{errors[field] && <span className="mt-1 block text-sm status-error">{errors[field]}</span>}</label>)}</div></fieldset>
      <fieldset><legend className="editorial text-2xl">Shipping Address</legend><div className="mt-5 grid sm:grid-cols-2 gap-4">{([
        ["line1", "Address"], ["city", "City"], ["province", "Province"], ["postalCode", "Postal code"]
      ] as [keyof typeof form, string][]).map(([field, label]) => <label key={field} className={field === "line1" ? "sm:col-span-2" : ""}><span className="label">{label}</span><input className="field" value={form[field]} onChange={(event) => update(field, event.target.value)} aria-invalid={!!errors[field]} />{errors[field] && <span className="mt-1 block text-sm status-error">{errors[field]}</span>}</label>)}</div></fieldset>
      <fieldset><legend className="editorial text-2xl">Delivery</legend><div className="mt-5 grid sm:grid-cols-2 gap-3">{["Standard", "Express"].map((method) => <label key={method} className={`min-h-16 border p-4 flex items-center gap-3 ${form.delivery === method ? "border-[#262421] bg-white" : "border-[#E5DFD7]"}`}><input type="radio" name="delivery" value={method} checked={form.delivery === method} onChange={() => update("delivery", method)} /><span><strong className="block text-sm">{method}</strong><span className="text-xs text-[#6B6560]">{method === "Standard" ? "3–5 working days · PKR 350" : "1–2 working days · PKR 650"}</span></span></label>)}</div></fieldset>
      <fieldset><legend className="editorial text-2xl">Payment</legend><p className="mt-2 text-xs text-[#715740]">Demonstration payment only. No real payment details are collected.</p><div className="mt-5 grid sm:grid-cols-2 gap-3">{["Cash on Delivery", "Simulated Card"].map((method) => <label key={method} className={`min-h-16 border p-4 flex items-center gap-3 ${form.payment === method ? "border-[#262421] bg-white" : "border-[#E5DFD7]"}`}><input type="radio" name="payment" value={method} checked={form.payment === method} onChange={() => update("payment", method)} /><span className="text-sm">{method}</span></label>)}</div></fieldset>
    </div><aside className="border border-[#E5DFD7] bg-white p-6 h-fit"><h2 className="editorial text-2xl">Order Summary</h2><div className="mt-5 space-y-3">{lines.map(({ item, product, variant }) => <div key={item.variantId} className="flex items-center gap-3 text-sm"><div className="relative h-16 w-12 shrink-0 bg-[#DFD6CA]"><Image src={product.images[0].src} alt={product.images[0].alt} fill unoptimized={isDataImage(product.images[0].src)} sizes="48px" className="object-cover object-top" /></div><span className="flex-1">{product.name}<small className="block text-[#6B6560]">{variant.size} × {item.quantity}</small></span><span>{formatPKR(product.price * item.quantity)}</span></div>)}</div><label className="mt-5 block"><span className="label">Coupon</span><input className="field" value={form.coupon} onChange={(event) => update("coupon", event.target.value)} placeholder="SEAMORA10" /></label><dl className="mt-6 space-y-3 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div><div className="flex justify-between"><dt>Discount</dt><dd>{formatPKR(discount)}</dd></div><div className="flex justify-between"><dt>Shipping</dt><dd>{formatPKR(shipping)}</dd></div><div className="mt-5 border-t border-[#E5DFD7] pt-5 flex justify-between font-semibold"><dt>Total</dt><dd>{formatPKR(total)}</dd></div></dl><button type="submit" className="btn-primary mt-6 w-full" disabled={submitting}>{submitting ? "Creating Order…" : "Place Demonstration Order"}</button></aside></form>}</main><Footer /></div>;
}
