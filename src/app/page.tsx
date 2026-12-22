"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { ProductCard } from "@/components/storefront/product-card";
import { useAppStore } from "@/stores/app-store";

export default function Home() {
  const products = useAppStore((state) => state.products);
  const published = products.filter((product) => product.status === "published").slice(0, 4);

  return (
    <div>
      <Header />
      <main>
        <section className="page-shell container-pad py-8 md:py-10">
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 relative min-h-[420px] lg:h-[600px] overflow-hidden border border-[#E5DFD7] bg-[#DFD6CA]">
              <Image src="/stitch-assets/hf_01_flagship_storefront_homepage/images/image_1.png" alt="Woman in a loose tailored warm ivory modest co-ord in a sunlit courtyard" fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]" />
            </div>
            <div className="lg:col-span-5 border border-[#E5DFD7] bg-white p-8 md:p-12 flex flex-col justify-between min-h-[420px]">
              <div>
                <p className="text-xs uppercase tracking-[.08em] text-[#715740]">Autumn / Winter Campaign</p>
                <h1 className="editorial mt-5 text-[32px] sm:text-[44px] lg:text-[64px] leading-[1.05]">Where Elegance Becomes Everyday.</h1>
                <p className="mt-5 max-w-lg text-base leading-7 text-[#6B6560]">Discover thoughtfully curated Eastern, Western and Fusion pieces designed for every version of you.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/collections" className="btn-primary">Explore the Collection</Link>
                  <Link href="/collections?sort=new" className="btn-secondary">Discover New Arrivals</Link>
                </div>
              </div>
              <div className="mt-10 pt-5 border-t border-[#E5DFD7] flex justify-between text-[11px] uppercase tracking-[.08em] text-[#6B6560]"><span>Raw Silk · Linen · Tailored Crepe</span><span>Look 01 / 04</span></div>
            </div>
          </div>
        </section>

        <section className="bg-white border-y border-[#E5DFD7]">
          <div className="page-shell container-pad py-16">
            <div className="flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Curated Silhouettes</p><h2 className="editorial mt-1 text-[36px]">Featured Collections</h2></div><Link href="/collections" className="hidden sm:block border-b border-[#262421] pb-1 text-xs uppercase">View All Edits</Link></div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                ["Eastern Heritage", "Eastern", "/stitch-assets/hf_23_collections_discovery/images/image_1.png"],
                ["The Linen Edit", "Fusion", "/stitch-assets/hf_23_collections_discovery/images/image_2.png"],
                ["Quiet Outerwear", "Western", "/stitch-assets/hf_23_collections_discovery/images/image_3.png"]
              ].map(([title, category, src]) => (
                <Link key={title} href={`/collections?category=${category}`} className="group border border-[#E5DFD7]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#DFD6CA]"><Image src={src} alt={`${title} modest fashion collection`} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                  <div className="p-5 flex justify-between"><h3 className="editorial text-2xl">{title}</h3><span aria-hidden="true">→</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="page-shell container-pad py-16">
          <div className="flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Just Arrived</p><h2 className="editorial mt-1 text-[36px]">New Arrivals</h2></div><Link href="/collections?sort=new" className="hidden sm:block border-b border-[#262421] pb-1 text-xs uppercase">View All</Link></div>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">{published.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
