"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { ProductCard } from "@/components/storefront/product-card";
import { useAppStore } from "@/stores/app-store";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const products = useAppStore((state) => state.products);
  const results = useMemo(() => products.filter((product) => product.status === "published" && `${product.name} ${product.category} ${product.collection}`.toLowerCase().includes(query.toLowerCase().trim())), [products, query]);
  return <div><Header /><main className="page-shell container-pad py-12 min-h-[520px]"><h1 className="editorial text-[36px] sm:text-[48px]">Search</h1><label className="label mt-6" htmlFor="search">Search the collection</label><input id="search" className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, category or collection" />{query && <p className="mt-5 text-sm text-[#6B6560]">{results.length} results</p>}<div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">{results.map((product) => <ProductCard key={product.id} product={product} />)}</div>{query && results.length === 0 && <div className="mt-8 border border-[#E5DFD7] bg-white p-10 text-center"><h2 className="editorial text-3xl">No results for “{query}”</h2></div>}</main><Footer /></div>;
}
