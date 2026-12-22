"use client";
import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return <div><Header /><main className="page-shell container-pad py-12"><h1 className="editorial text-5xl">Customer Care</h1>{sent ? <p className="mt-6 text-sm status-success" role="status">Your demonstration message has been recorded.</p> : <form className="mt-7 max-w-xl space-y-4" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label><span className="label">Email</span><input className="field" type="email" required /></label><label><span className="label">Message</span><textarea className="field min-h-32" required /></label><button type="submit" className="btn-primary">Send Demonstration Message</button></form>}</main><Footer /></div>;
}
