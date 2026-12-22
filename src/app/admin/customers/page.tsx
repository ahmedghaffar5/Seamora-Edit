"use client";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";

export default function AdminCustomersPage() {
  const customers = useAppStore((state) => state.customers);
  return <AdminShell><h1 className="editorial text-4xl">Customers</h1><section className="mt-6 border border-[#E5DFD7] bg-white"><div className="divide-y divide-[#E5DFD7]">{customers.map((customer) => <div key={customer.id} className="grid sm:grid-cols-3 gap-3 p-5 text-sm"><strong>{customer.name}</strong><span>{customer.email}</span><span className="uppercase text-xs">{customer.role}</span></div>)}</div></section></AdminShell>;
}
