"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Heart } from "lucide-react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR, formatUSD } from "@/lib/money";
import { isDataImage } from "@/lib/product-images";

function ProductContent() {
  const params = useParams<{ slug: string }>();
  const product = useAppStore((state) => state.products.find((item) => item.slug === params.slug));
  const { addToCart, wishlist, toggleWishlist, currency } = useAppStore();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [imageIndex, setImageIndex] = useState(0);

  if (!product) return <><Header /><main className="page-shell container-pad py-20 text-center"><h1 className="editorial text-4xl">Product not found</h1><Link href="/collections" className="btn-primary mt-6">Return to Collection</Link></main><Footer /></>;
  if (product.status !== "published") return <><Header /><main className="page-shell container-pad py-20 text-center"><h1 className="editorial text-4xl">This piece is unavailable</h1><Link href="/collections" className="btn-primary mt-6">Browse Available Pieces</Link></main><Footer /></>;

  const colors = Array.from(new Set(product.variants.map((item) => item.color)));
  const selectedColor = color || colors[0] || "";
  const variant = product.variants.find((item) => item.size === size && item.color === selectedColor);
  const saved = wishlist.includes(product.id);

  function handleAdd() {
    if (!variant) { setMessage("Please select a size."); return; }
    if (variant.inventory < 1) { setMessage("This size is currently unavailable."); return; }
    if (addToCart({ productId: product!.id, variantId: variant.id, quantity })) setMessage("Added to your bag.");
    else setMessage("The requested quantity is unavailable.");
  }

  return (
    <div><Header /><main className="page-shell container-pad py-8 md:py-12">
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] lg:h-[720px] overflow-hidden border border-[#E5DFD7] bg-[#DFD6CA]"><Image src={product.images[imageIndex]?.src ?? product.images[0].src} alt={product.images[imageIndex]?.alt ?? product.images[0].alt} fill unoptimized={isDataImage(product.images[imageIndex]?.src ?? product.images[0].src)} sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top" /></div>
          {product.images.length > 1 && <div className="mt-3 flex gap-3">{product.images.map((image, index) => <button key={image.src} type="button" className={`relative h-24 w-20 border ${index === imageIndex ? "border-[#262421]" : "border-[#E5DFD7]"}`} onClick={() => setImageIndex(index)} aria-label={`View image ${index + 1}`}><Image src={image.src} alt="" fill unoptimized={isDataImage(image.src)} className="object-cover object-top" /></button>)}</div>}
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
          <p className="text-xs uppercase tracking-[.08em] text-[#715740]">{product.category} · {product.collection}</p>
          <h1 className="editorial mt-2 text-[36px] sm:text-[48px] leading-tight">{product.name}</h1>
          <p className="mt-4 text-lg tabular-nums">{currency === "PKR" ? formatPKR(product.price) : formatUSD(product.price)}</p>
          {product.compareAt && <p className="mt-1 text-sm text-[#6B6560] line-through">{currency === "PKR" ? formatPKR(product.compareAt) : formatUSD(product.compareAt)}</p>}
          <p className="mt-6 text-sm leading-6 text-[#6B6560]">{product.description}</p>
          {colors.length > 0 && <fieldset className="mt-8"><legend className="label">Select color</legend><div className="flex flex-wrap gap-2">{colors.map((item) => <button key={item} type="button" aria-pressed={selectedColor === item} className={`min-h-11 border px-4 ${selectedColor === item ? "bg-[#262421] text-white border-[#262421]" : "bg-white border-[#E5DFD7]"}`} onClick={() => { setColor(item); setMessage(""); }}>{item}</button>)}</div></fieldset>}
          <fieldset className="mt-6"><legend className="label">Select size</legend><div className="flex flex-wrap gap-2">{product.variants.filter((item) => item.color === selectedColor).map((item) => <button key={item.id} type="button" disabled={item.inventory < 1} className={`min-h-11 min-w-11 border px-4 ${size === item.size ? "bg-[#262421] text-white border-[#262421]" : "bg-white border-[#E5DFD7]"} disabled:opacity-40`} onClick={() => { setSize(item.size); setMessage(""); }}>{item.size}</button>)}</div></fieldset>
          <div className="mt-6 flex items-center gap-3"><label className="label mb-0" htmlFor="quantity">Quantity</label><div className="flex border border-[#E5DFD7]"><button type="button" className="min-h-11 min-w-11" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button><output id="quantity" className="min-w-11 min-h-11 flex items-center justify-center border-x border-[#E5DFD7]">{quantity}</output><button type="button" className="min-h-11 min-w-11" onClick={() => setQuantity((value) => variant ? Math.min(variant.inventory, value + 1) : value + 1)} aria-label="Increase quantity">+</button></div></div>
          <div className="mt-6 grid grid-cols-[1fr_44px] gap-3"><button type="button" className="btn-primary w-full" onClick={handleAdd}>Add to Bag</button><button type="button" className="min-h-11 min-w-11 border border-[#E5DFD7] bg-white flex items-center justify-center" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWishlist(product.id)}><Heart size={19} fill={saved ? "currentColor" : "none"} /></button></div>
          {message && <p className={`mt-4 text-sm ${message.includes("Added") ? "status-success" : "status-error"}`} role="status">{message}</p>}
          <div className="mt-8 border-t border-[#E5DFD7]"><details className="border-b border-[#E5DFD7] py-4"><summary className="cursor-pointer text-sm font-medium">Fabric & Care</summary><p className="mt-3 text-sm text-[#6B6560]">{product.fabric}. {product.care}.</p></details><details className="border-b border-[#E5DFD7] py-4"><summary className="cursor-pointer text-sm font-medium">Size Guide</summary><p className="mt-3 text-sm text-[#6B6560]">S: 36–38 · M: 38–40 · L: 40–42 · XL: 42–44 inches. Relaxed fit.</p></details></div>
        </div>
      </div>
    </main><Footer /></div>
  );
}

export default function ProductPage() {
  return <Suspense fallback={<div className="page-shell container-pad py-12">Loading product…</div>}><ProductContent /></Suspense>;
}
