"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAppStore } from "@/stores/app-store";

function HeaderContent() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const isNewArrivals = pathname === "/collections" && searchParams.get("sort") === "new";
  const { cart, wishlist, currency, setCurrency } = useAppStore();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <div className="min-h-9 bg-[#262421] text-white px-[clamp(16px,3.333vw,48px)] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_2fr_1fr] items-center gap-3 py-1 text-[10px] sm:text-xs">
        <span className="uppercase tracking-[.08em]">Exclusively Women&apos;s Fashion</span>
        <span className="hidden md:block text-center">Complimentary delivery on qualifying orders across Pakistan &amp; worldwide.</span>
        <button type="button" className="min-h-7 justify-self-end whitespace-nowrap uppercase tracking-[.08em]" onClick={() => setCurrency(currency === "PKR" ? "USD" : "PKR")} aria-label="Switch currency">
          {currency === "PKR" ? "PKR ₨ / USD $" : "USD $ / PKR ₨"} 
        </button>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#E5DFD7] bg-white">
        <div className="page-shell container-pad h-20 grid grid-cols-[44px_1fr_auto] lg:grid-cols-12 items-center gap-4">
          <button type="button" className="lg:hidden min-h-11 min-w-11 flex items-center justify-center" aria-label="Open navigation" onClick={() => setOpen(true)}>
            <Menu size={21} />
          </button>
          <nav className="hidden lg:flex lg:col-span-5 items-center gap-6 text-xs font-semibold uppercase tracking-[.08em]" aria-label="Primary navigation">
            <Link href="/collections?sort=new" aria-current={isNewArrivals ? "page" : undefined} className={isNewArrivals ? "border-b border-[#262421] pb-1" : ""}>New Arrivals</Link>
            {["Eastern", "Western", "Fusion"].map((item) => <Link key={item} href={`/collections?category=${item}`} aria-current={category === item ? "page" : undefined} className={category === item ? "text-[#262421] border-b border-[#262421] pb-1" : "text-[#6B6560]"}>{item}</Link>)}
            <Link href="/collections" aria-current={pathname === "/collections" && !category && !isNewArrivals ? "page" : undefined} className={!category && !isNewArrivals ? "text-[#262421] border-b border-[#262421] pb-1" : "text-[#6B6560]"}>Collections</Link>
          </nav>
          <Link href="/" className="lg:col-span-2 text-center" aria-label="SEAMORA EDIT home">
            <span className="editorial block text-xl leading-none uppercase">SEAMORA EDIT</span>
            <span className="hidden sm:block mt-1 text-[10px] uppercase tracking-[.08em] text-[#6B6560]">Wear Your Own Story.</span>
          </Link>
          <div className="lg:col-span-5 flex items-center justify-end gap-2 sm:gap-5">
            <Link href="/search" className="min-h-11 min-w-11 flex items-center justify-center gap-1" aria-label="Search">
              <Search size={20} /><span className="hidden xl:inline text-xs uppercase">Search</span>
            </Link>
            <Link href="/account" className="hidden sm:flex min-h-11 min-w-11 items-center justify-center" aria-label="Account"><User size={20} /></Link>
            <Link href="/wishlist" className="min-h-11 min-w-11 flex items-center justify-center relative" aria-label={`Wishlist (${wishlist.length} saved items)`}>
              <Heart size={20} /><span className="absolute right-0 top-1 min-w-5 h-5 px-1 rounded-full bg-[#262421] text-white text-[10px] flex items-center justify-center">{wishlist.length}</span>
            </Link>
            <Link href="/bag" className="min-h-11 min-w-11 flex items-center justify-center relative" aria-label={`Shopping bag (${cartCount} items)`}>
              <ShoppingBag size={20} /><span className="absolute right-0 top-1 min-w-5 h-5 px-1 rounded-full bg-[#262421] text-white text-[10px] flex items-center justify-center">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/20" role="dialog" aria-modal="true" aria-label="Navigation">
          <nav className="h-full w-[280px] max-w-[85vw] bg-white p-6 flex flex-col gap-2 border-r border-[#E5DFD7]">
            <button type="button" className="self-end min-h-11 min-w-11" onClick={() => setOpen(false)} aria-label="Close navigation">×</button>
            {["New Arrivals", "Eastern", "Western", "Fusion", "Collections"].map((label) => (
              <Link key={label} href={label === "Collections" ? "/collections" : label === "New Arrivals" ? "/collections?sort=new" : `/collections?category=${label}`} className="py-3 border-b border-[#E5DFD7] text-sm uppercase" onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href="/account" className="py-3 text-sm uppercase" onClick={() => setOpen(false)}>Account</Link>
          </nav>
        </div>
      )}
    </>
  );
}

export function Header() {
  return (
    <Suspense fallback={<header className="h-20 border-b border-[#E5DFD7] bg-white" />}>
      <HeaderContent />
    </Suspense>
  );
}
