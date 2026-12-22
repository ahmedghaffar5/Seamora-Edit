"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { formatPKR, formatUSD } from "@/lib/money";
import type { Product } from "@/types";
import { useState } from "react";
import { isDataImage } from "@/lib/product-images";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, currency, addToCart } = useAppStore();
  const [quickView, setQuickView] = useState(false);
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");
  const saved = wishlist.includes(product.id);
  return (
    <article className="group border border-[#E5DFD7] bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#DFD6CA]">
        <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image src={product.images[0].src} alt={product.images[0].alt} fill unoptimized={isDataImage(product.images[0].src)} sizes="(max-width: 768px) 50vw, 25vw" className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" />
        </Link>
        <button type="button" className={`absolute right-3 top-3 min-h-11 min-w-11 flex items-center justify-center border border-[#E5DFD7] bg-white ${saved ? "text-[#715740]" : "text-[#262421]"}`} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} onClick={() => toggleWishlist(product.id)}>
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-[11px] uppercase tracking-[.08em] text-[#715740]">{product.category} · {product.collection}</p>
        <Link href={`/products/${product.slug}`}><h2 className="editorial mt-1 text-xl">{product.name}</h2></Link>
        <p className="mt-2 text-sm tabular-nums">{currency === "PKR" ? formatPKR(product.price) : formatUSD(product.price)}</p>
        <button type="button" className="mt-3 min-h-11 text-xs uppercase underline" onClick={() => { setQuickView(true); setMessage(""); }}>Quick view</button>
      </div>
      {quickView && (
        <div className="fixed inset-0 z-50 bg-black/20 p-4 flex items-center justify-center" role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`} onKeyDown={(event) => { if (event.key === "Escape") setQuickView(false); }}>
          <div className="w-full max-w-lg border border-[#E5DFD7] bg-white p-5">
            <div className="flex justify-between gap-4"><h2 className="editorial text-3xl">{product.name}</h2><button type="button" className="min-h-11 min-w-11" aria-label="Close quick view" onClick={() => setQuickView(false)}>×</button></div>
            <div className="mt-4 grid grid-cols-[120px_1fr] gap-4"><div className="relative aspect-[4/5]"><Image src={product.images[0].src} alt={product.images[0].alt} fill unoptimized={isDataImage(product.images[0].src)} sizes="120px" className="object-cover object-top" /></div><div><p className="text-sm text-[#6B6560]">{product.description}</p><p className="mt-3 text-sm">{currency === "PKR" ? formatPKR(product.price) : formatUSD(product.price)}</p><div className="mt-4 flex flex-wrap gap-2">{product.variants.map((variant) => <button key={variant.id} type="button" disabled={variant.inventory === 0} aria-pressed={size === variant.size} className={`min-h-11 min-w-11 border ${size === variant.size ? "bg-[#262421] text-white" : "border-[#E5DFD7]"} disabled:opacity-40`} onClick={() => setSize(variant.size)}>{variant.size}</button>)}</div></div></div>
            <button type="button" className="btn-primary mt-5 w-full" onClick={() => { const variant = product.variants.find((item) => item.size === size); if (!variant) { setMessage("Please select a size."); return; } if (addToCart({ productId: product.id, variantId: variant.id, quantity: 1 })) setMessage("Added to your bag."); else setMessage("This size is unavailable."); }}>Add to Bag</button>
            {message && <p className={`mt-3 text-sm ${message === "Added to your bag." ? "status-success" : "status-error"}`} role="status">{message}</p>}
          </div>
        </div>
      )}
    </article>
  );
}
