"use client";

import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { ProductCard } from "@/components/storefront/product-card";
import { useAppStore } from "@/stores/app-store";
import Link from "next/link";
import { useState } from "react";

export default function WishlistPage() {
  const { products, wishlist, moveWishlistToBag, toggleWishlist } = useAppStore();
  const [message, setMessage] = useState("");
  const saved = products.filter((product) => wishlist.includes(product.id));
  return <div><Header /><main className="page-shell container-pad py-12 min-h-[520px]"><div className="border-b border-[#E5DFD7] pb-6"><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Digital Wardrobe</p><h1 className="editorial mt-1 text-[36px] sm:text-[48px]">Wishlist</h1></div>{saved.length ? <><div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">{saved.map((product) => <div key={product.id}><ProductCard product={product} /><div className="mt-2 grid grid-cols-2 gap-2"><button type="button" className="btn-primary px-2" onClick={() => { const moved = moveWishlistToBag(product.id); setMessage(moved ? `${product.name} moved to bag.` : `${product.name} is unavailable.`); }}>Move to Bag</button><button type="button" className="btn-secondary px-2" onClick={() => toggleWishlist(product.id)}>Remove</button></div></div>)}</div>{message && <p className="mt-5 text-sm" role="status">{message}</p>}</> : <div className="mt-10 border border-[#E5DFD7] bg-white p-10 text-center"><h2 className="editorial text-3xl">Your wishlist is empty</h2><p className="mt-3 text-sm text-[#6B6560]">Save the pieces you would like to return to.</p><Link href="/collections" className="btn-primary mt-6">Explore the Collection</Link></div>}</main><Footer /></div>;
}
