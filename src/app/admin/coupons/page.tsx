"use client";

import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminCouponsPage() {
  return (
    <AdminShell>
      <p className="text-xs uppercase text-[#715740]">Sales</p>
      <h1 className="editorial mt-1 text-4xl">Coupons</h1>
      <section className="mt-6 max-w-xl border border-[#E5DFD7] bg-white p-6">
        <div className="flex items-center justify-between"><div><p className="label">SEAMORA10</p><p className="text-sm text-[#6B6560]">10% demonstration discount</p></div><span className="text-xs uppercase text-[#2E5E4E]">Active</span></div>
      </section>
    </AdminShell>
  );
}
