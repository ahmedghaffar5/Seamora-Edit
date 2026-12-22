"use client";
import { AdminShell } from "@/components/admin/admin-shell";
export default function AdminSettingsPage() {
  return <AdminShell><h1 className="editorial text-4xl">Store Settings</h1><div className="mt-6 max-w-xl border border-[#E5DFD7] bg-white p-6"><p className="text-sm">Store currency: PKR</p><p className="mt-3 text-sm">Fixed demonstration USD rate: PKR 278 per USD</p><p className="mt-3 text-sm text-[#6B6560]">Data is browser-local and resets from the demo control.</p></div></AdminShell>;
}
