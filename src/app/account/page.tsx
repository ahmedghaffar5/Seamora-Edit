"use client";

import Link from "next/link";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";
import { formatPKR } from "@/lib/money";
import { useState } from "react";

export default function AccountPage() {
  const { currentUser, orders, addresses, logout, updateProfile, upsertAddress } = useAppStore();
  const [profileName, setProfileName] = useState(currentUser?.name ?? "");
  const [profileEmail, setProfileEmail] = useState(currentUser?.email ?? "");
  const [profileMessage, setProfileMessage] = useState("");
  const [addressMessage, setAddressMessage] = useState("");
  const [address, setAddress] = useState(addresses[0] ?? { id: "addr-new", name: "", phone: "", line1: "", city: "", province: "", postalCode: "" });
  if (!currentUser) return <div><Header /><main className="page-shell container-pad py-16 min-h-[520px] text-center"><h1 className="editorial text-4xl">Sign in to view your account</h1><Link href="/login" className="btn-primary mt-6">Sign In</Link></main><Footer /></div>;
  const mine = orders.filter((order) => order.customerId === currentUser.id || order.email === currentUser.email);
  return <div><Header /><main className="page-shell container-pad py-12 min-h-[520px]"><div className="flex items-end justify-between border-b border-[#E5DFD7] pb-6"><div><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Account</p><h1 className="editorial mt-1 text-[36px]">Welcome, {currentUser.name}</h1></div><button type="button" className="btn-secondary" onClick={logout}>Logout</button></div>
    <div className="mt-8 grid lg:grid-cols-2 gap-6">
      <section className="border border-[#E5DFD7] bg-white p-6"><h2 className="editorial text-3xl">Personal Information</h2><div className="mt-5 space-y-4"><label><span className="label">Full name</span><input className="field" value={profileName} onChange={(event) => setProfileName(event.target.value)} /></label><label><span className="label">Email</span><input className="field" type="email" value={profileEmail} onChange={(event) => setProfileEmail(event.target.value)} /></label>{profileMessage && <p className="text-sm status-success">{profileMessage}</p>}<button type="button" className="btn-primary" onClick={() => { if (updateProfile(profileName, profileEmail)) setProfileMessage("Profile updated."); else setProfileMessage("Enter a unique valid email and name."); }}>Save Profile</button></div></section>
      <section className="border border-[#E5DFD7] bg-white p-6"><h2 className="editorial text-3xl">Saved Address</h2><div className="mt-5 grid sm:grid-cols-2 gap-4">{(["name","phone","line1","city","province","postalCode"] as const).map((field) => <label key={field} className={field === "line1" ? "sm:col-span-2" : ""}><span className="label">{field === "postalCode" ? "Postal code" : field === "line1" ? "Address" : field}</span><input className="field" value={address[field]} onChange={(event) => setAddress((state) => ({ ...state, [field]: event.target.value }))} /></label>)}</div>{addressMessage && <p className="mt-3 text-sm status-success">{addressMessage}</p>}<button type="button" className="btn-primary mt-4" onClick={() => { upsertAddress(address); setAddressMessage("Address saved."); }}>Save Address</button></section>
    </div>
    <section className="mt-8"><h2 className="editorial text-3xl">Order History</h2>{mine.length ? <div className="mt-5 border-t border-[#E5DFD7]">{mine.map((order) => <article key={order.id} className="grid sm:grid-cols-4 gap-4 border-b border-[#E5DFD7] py-5 text-sm"><div><span className="block label">Reference</span>{order.reference}</div><div><span className="block label">Status</span>{order.status}</div><div><span className="block label">Total</span>{formatPKR(order.total)}</div><Link href={`/account/orders/${order.id}`} className="underline self-end">View order</Link></article>)}</div> : <p className="mt-5 text-sm text-[#6B6560]">No demonstration orders yet.</p>}</section></main><Footer /></div>;
}
