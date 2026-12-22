"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import { isDataImage } from "@/lib/product-images";

export default function AdminProductsPage() {
  const products = useAppStore((state) => state.products);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("name");
  const archiveProduct = useAppStore((state) => state.archiveProduct);
  let filtered = products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase()) && (status === "all" || product.status === status));
  filtered = [...filtered].sort((a, b) => sort === "price" ? b.price - a.price : a.name.localeCompare(b.name));
  return (
    <AdminShell>
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs uppercase text-[#715740]">Catalog</p><h1 className="editorial mt-1 text-4xl">Products</h1></div><Link href="/admin/products/new" className="btn-primary">Add Product</Link></div>
      <div className="mt-6 grid sm:grid-cols-3 gap-3"><label><span className="sr-only">Search products</span><input aria-label="Search products" className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or SKU" /></label><label><span className="sr-only">Publication status</span><select aria-label="Publication status" className="field" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select></label><label><span className="sr-only">Sort products</span><select aria-label="Sort products" className="field" value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name A-Z</option><option value="price">Price high-low</option></select></label></div>
      <section className="mt-5 border border-[#E5DFD7] bg-white overflow-x-auto"><table className="w-full min-w-[820px] text-sm"><thead className="bg-[#FAF8F5] text-xs uppercase text-[#6B6560]"><tr><th className="p-4 text-left">Product</th><th className="p-4 text-left">SKU</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Price</th><th className="p-4 text-left">Inventory</th><th className="p-4 text-left">Action</th></tr></thead><tbody>{filtered.map((product) => <tr key={product.id} className="border-t border-[#E5DFD7]"><td className="p-4"><div className="flex items-center gap-3"><div className="relative h-14 w-11 bg-[#DFD6CA]"><Image src={product.images[0].src} alt="" fill unoptimized={isDataImage(product.images[0].src)} className="object-cover object-top" /></div><span>{product.name}</span></div></td><td className="p-4">{product.sku}</td><td className="p-4">{product.status}</td><td className="p-4">{formatPKR(product.price)}</td><td className="p-4">{product.variants.reduce((sum, variant) => sum + variant.inventory, 0)}</td><td className="p-4"><div className="flex gap-3"><Link href={`/admin/products/${product.id}/edit`} className="underline">Edit</Link>{product.status !== "archived" && <button type="button" className="underline" onClick={() => { if (window.confirm(`Archive ${product.name}?`)) archiveProduct(product.id); }}>Archive</button>}</div></td></tr>)}</tbody></table></section>
    </AdminShell>
  );
}
