"use client";

import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return <div><Header /><main className="page-shell container-pad py-16 min-h-[520px]"><div className="max-w-md mx-auto border border-[#E5DFD7] bg-white p-7 sm:p-10"><h1 className="editorial text-[36px]">Password Recovery</h1>{sent ? <p className="mt-5 text-sm text-[#2E5E4E]" role="status">If an account exists for {email}, a demonstration recovery message would be sent.</p> : <form className="mt-6" onSubmit={(event) => { event.preventDefault(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setSent(true); }}><label><span className="label">Email</span><input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><button type="submit" className="btn-primary mt-5 w-full">Send Demonstration Link</button></form>}<p className="mt-5 text-xs text-[#6B6560]">No email is sent; this flow is for demonstration only.</p></div></main><Footer /></div>;
}
