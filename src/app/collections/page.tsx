"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { ProductCard } from "@/components/storefront/product-card";
import { useAppStore } from "@/stores/app-store";

function CollectionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category") ?? "All";
  const categoryParam = ["All", "Eastern", "Western", "Fusion"].includes(rawCategory) ? rawCategory : "All";
  const sortParam = ["featured", "new", "price-low", "price-high"].includes(searchParams.get("sort") ?? "") ? (searchParams.get("sort") ?? "featured") : "featured";
  const [size, setSize] = useState("All");
  const [color, setColor] = useState("All");
  const [price, setPrice] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [visibleCount, setVisibleCount] = useState(4);

  function updateCategory(nextCategory: string) {
    setVisibleCount(4);
    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === "All") params.delete("category");
    else params.set("category", nextCategory);
    const query = params.toString();
    router.push(query ? `/collections?${query}` : "/collections");
  }

  function updateSort(nextSort: string) {
    setVisibleCount(4);
    const params = new URLSearchParams(searchParams.toString());
    if (nextSort === "featured") params.delete("sort");
    else params.set("sort", nextSort);
    const query = params.toString();
    router.push(query ? `/collections?${query}` : "/collections");
  }

  function clearFilters() {
    setVisibleCount(4);
    setSize("All");
    setColor("All");
    setPrice("All");
    setAvailability("All");
    router.push("/collections");
  }
  const products = useAppStore((state) => state.products);
  const filtered = useMemo(() => {
    let result = products.filter((product) => product.status === "published" && (categoryParam === "All" || product.category === categoryParam));
    if (size !== "All") result = result.filter((product) => product.variants.some((variant) => variant.size === size));
    if (color !== "All") result = result.filter((product) => product.variants.some((variant) => variant.color === color));
    if (availability === "In Stock") result = result.filter((product) => product.variants.some((variant) => variant.inventory > 0));
    if (availability === "Low Stock") result = result.filter((product) => product.variants.some((variant) => variant.inventory > 0 && variant.inventory <= 3));
    if (price === "Under 15k") result = result.filter((product) => product.price < 15000);
    if (price === "15k to 20k") result = result.filter((product) => product.price >= 15000 && product.price <= 20000);
    if (price === "Over 20k") result = result.filter((product) => product.price > 20000);
    if (sortParam === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sortParam === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sortParam === "new") result = [...result].reverse();
    return result;
  }, [products, categoryParam, sortParam, size, color, price, availability]);

  return (
    <div><Header /><main className="page-shell container-pad py-10">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[#E5DFD7] pb-6">
        <div><p className="text-xs uppercase tracking-[.08em] text-[#715740]">The Collection</p><h1 className="editorial mt-1 text-[36px] sm:text-[48px]">Modest Modernity</h1></div>
        <label className="text-xs uppercase">Sort <select aria-label="Sort catalog" className="field mt-2 min-w-44" value={sortParam} onChange={(event) => updateSort(event.target.value)}><option value="featured">Featured</option><option value="new">Newest</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option></select></label>
      </div>
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Category filters">{["All", "Eastern", "Western", "Fusion"].map((item) => <button key={item} type="button" aria-pressed={categoryParam === item} className={`min-h-11 px-5 border text-xs uppercase ${categoryParam === item ? "bg-[#262421] text-white border-[#262421]" : "bg-white border-[#E5DFD7]"}`} onClick={() => updateCategory(item)}>{item}</button>)}</div>
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-5 gap-3">
        <label><span className="label">Size</span><select aria-label="Size" className="field" value={size} onChange={(event) => { setVisibleCount(4); setSize(event.target.value); }}>{["All", "XS", "S", "M", "L", "XL"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="label">Color</span><select aria-label="Color" className="field" value={color} onChange={(event) => { setVisibleCount(4); setColor(event.target.value); }}>{["All", "Warm Ivory", "Soft Sand", "Charcoal", "Dusty Rose", "Mocha", "Sand", "White", "Olive"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="label">Price</span><select aria-label="Price" className="field" value={price} onChange={(event) => { setVisibleCount(4); setPrice(event.target.value); }}>{["All", "Under 15k", "15k to 20k", "Over 20k"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="label">Availability</span><select aria-label="Availability" className="field" value={availability} onChange={(event) => { setVisibleCount(4); setAvailability(event.target.value); }}>{["All", "In Stock", "Low Stock"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <button type="button" className="btn-secondary self-end" onClick={clearFilters}>Clear Filters</button>
      </div>
      <p className="mt-6 text-sm text-[#6B6560]">{filtered.length} pieces</p>
      {filtered.length ? <><div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">{filtered.slice(0, visibleCount).map((product) => <ProductCard key={product.id} product={product} />)}</div>{visibleCount < filtered.length && <div className="mt-8 text-center"><button type="button" className="btn-secondary" onClick={() => setVisibleCount((count) => count + 4)}>Load More</button></div>}</> : <div className="mt-8 border border-[#E5DFD7] bg-white p-10 text-center"><h2 className="editorial text-3xl">No pieces found</h2><button type="button" className="btn-secondary mt-5" onClick={clearFilters}>Clear filters</button></div>}
    </main><Footer /></div>
  );
}

export default function CollectionsPage() {
  return <Suspense fallback={<div className="page-shell container-pad py-12">Loading collection…</div>}><CollectionsContent /></Suspense>;
}
