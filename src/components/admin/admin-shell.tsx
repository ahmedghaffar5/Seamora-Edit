"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppStore } from "@/stores/app-store";
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut } from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/categories", label: "Categories", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Package },
  { href: "/admin/collections", label: "Collections", icon: Package },
  { href: "/admin/coupons", label: "Coupons", icon: ShoppingBag },
  { href: "/admin/analytics", label: "Analytics", icon: LayoutDashboard },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { adminAuthenticated, logout, resetDemo } = useAppStore();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!adminAuthenticated) router.replace("/admin/login");
    }, 250);
    return () => window.clearTimeout(timer);
  }, [adminAuthenticated, router]);

  if (!adminAuthenticated) return null;

  return (
    <div className="admin-ui min-h-screen bg-[#F7F4EF] flex">
      <aside className="hidden lg:flex w-[248px] shrink-0 min-h-screen flex-col justify-between border-r border-[#E5DFD7] bg-white">
        <div className="p-6">
          <Link href="/admin"><span className="editorial block text-lg">SEAMORA EDIT</span><span className="mt-1 block text-[11px] uppercase tracking-[.08em] text-[#6B6560]">Admin Console</span></Link>
          <nav className="mt-8 flex flex-col gap-1" aria-label="Admin navigation">
            {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={`min-h-11 px-3 flex items-center gap-3 text-sm ${pathname === href ? "border-l-2 border-[#262421] bg-[#F7F4EF]" : "text-[#6B6560] hover:bg-[#F7F4EF]"}`}><Icon size={18} />{label}</Link>)}
          </nav>
        </div>
        <div className="p-6 border-t border-[#E5DFD7] space-y-2">
          <Link href="/" className="min-h-11 px-3 flex items-center text-sm">View Storefront</Link>
          <button type="button" className="min-h-11 px-3 flex items-center gap-3 text-sm" onClick={() => { logout(); router.push("/admin/login"); }}><LogOut size={18} />Sign Out</button>
          <button type="button" className="min-h-11 px-3 text-xs uppercase text-[#715740]" onClick={resetDemo}>Reset Demo Data</button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="h-16 sticky top-0 z-30 border-b border-[#E5DFD7] bg-white px-5 md:px-8 flex items-center justify-between"><span className="text-sm">{pathname.replace("/admin", "Administration") || "Administration"}</span><Link href="/" className="hidden sm:block text-xs uppercase border-b border-[#262421]">View Storefront</Link></header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
