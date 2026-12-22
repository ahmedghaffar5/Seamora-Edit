"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import { isDataImage } from "@/lib/product-images";

export default function BagPage() {
  const { cart, products, updateCart, removeCartItem } = useAppStore();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const lines = cart.map((item) => {
    const product = products.find((p) => p.id === item.productId)!;
    const variant = product.variants.find((v) => v.id === item.variantId)!;
    return { item, product, variant };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.item.quantity, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 0 ? 350 : 0;
  const total = subtotal - discount + shipping;

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "SEAMORA10") { setDiscountApplied(true); setCouponMessage("SEAMORA10 applied: 10% discount."); }
    else { setDiscountApplied(false); setCouponMessage("This coupon is invalid."); }
  }

  function removeCoupon() {
    setCoupon("");
    setDiscountApplied(false);
    setCouponMessage("Coupon removed.");
  }

  return <div><Header /><main className="page-shell container-pad py-12 min-h-[520px]"><div className="border-b border-[#E5DFD7] pb-6"><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Your Selection</p><h1 className="editorial mt-1 text-[36px] sm:text-[48px]">Shopping Bag</h1></div>{cart.length === 0 ? <div className="mt-10 border border-[#E5DFD7] bg-white p-10 text-center"><h2 className="editorial text-3xl">Your bag is empty</h2><Link href="/collections" className="btn-primary mt-6">Explore the Collection</Link></div> : <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-8"><div className="border-t border-[#E5DFD7]">{lines.map(({ item, product, variant }) => <article key={item.variantId} className="grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-4 border-b border-[#E5DFD7] py-5"><div className="relative aspect-[4/5] bg-[#DFD6CA]"><Image src={product.images[0].src} alt={product.images[0].alt} fill unoptimized={isDataImage(product.images[0].src)} className="object-cover object-top" /></div><div><h2 className="editorial text-xl">{product.name}</h2><p className="mt-1 text-sm text-[#6B6560]">{variant.color} · {variant.size} · {product.sku}</p><p className="mt-3 text-sm tabular-nums">{formatPKR(product.price)}</p><div className="mt-4 flex items-center gap-4"><div className="flex border border-[#E5DFD7]"><button type="button" className="min-h-11 min-w-11" onClick={() => updateCart(item.variantId, item.quantity - 1)} aria-label="Decrease quantity">−</button><span className="min-h-11 min-w-11 flex items-center justify-center border-x border-[#E5DFD7]">{item.quantity}</span><button type="button" className="min-h-11 min-w-11" onClick={() => updateCart(item.variantId, item.quantity + 1)} aria-label="Increase quantity">+</button></div><button type="button" className="min-h-11 text-xs uppercase underline" onClick={() => removeCartItem(item.variantId)}>Remove</button></div></div></article>)}</div><aside className="border border-[#E5DFD7] bg-white p-6 h-fit"><h2 className="editorial text-2xl">Order Summary</h2>  <div className="mt-5 flex gap-2"><label className="sr-only" htmlFor="coupon">Coupon code</label><input id="coupon" className="field" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" /><button type="button" className="btn-secondary px-4" onClick={applyCoupon}>Apply</button></div>{discountApplied && <button type="button" className="mt-2 min-h-11 text-xs uppercase underline" onClick={removeCoupon}>Remove Coupon</button>}{couponMessage && <p className={`mt-3 text-sm ${discountApplied ? "status-success" : "status-error"}`}>{couponMessage}</p>}<dl className="mt-6 space-y-3 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div><div className="flex justify-between"><dt>Discount</dt><dd>{formatPKR(discount)}</dd></div><div className="flex justify-between"><dt>Shipping</dt><dd>{formatPKR(shipping)}</dd></div><div className="mt-5 border-t border-[#E5DFD7] pt-5 flex justify-between font-semibold"><dt>Grand Total</dt><dd>{formatPKR(total)}</dd></div></dl><Link href="/checkout" className="btn-primary mt-6 w-full">Proceed to Checkout</Link></aside></div>}</main><Footer /></div>;
}
